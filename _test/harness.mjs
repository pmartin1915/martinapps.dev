// harness.mjs: run martinapps.dev's own checks against a DISPOSABLE copy of the repo and write result.json.
// Usage: node _test/harness.mjs [--full] [--with-worker] [--ref <git-ref>] [--negative]
//   --full          also crawl every page (~3 min; that step's timeout is 900 s, others 300 s)
//   --with-worker   also boot _contact-worker/harness.mjs and probe /support/ + /__sent (nothing is sent)
//   --ref <ref>     git ref to archive and test (default origin/main); must resolve
//   --negative      plant a wrong expected answer in the COPY's _search/queries.json (first 6 queries'
//                   top -> /__harness-negative__), so the score step must exit 1: the run exits 1
//                   BY DESIGN. The live checkout is never touched; the edit lives in the copy only.
// Env: MARTINAPPS_HARNESS_TIMEOUT_MS overrides every step's timeout (positive integer ms).
// Exit: 0 all scenarios pass, 1 a check failed (failure beats cannot-tell), 2 could not tell.
// Node 24, builtins only. Never writes into the repo; everything runs under the os tmpdir.
import { spawn, spawnSync } from 'node:child_process';
import { createServer } from 'node:net';
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { setTimeout as sleep } from 'node:timers/promises';

const THIS = fileURLToPath(import.meta.url);
const ROOT = path.resolve(path.dirname(THIS), '..');
const RUNID = new Date().toISOString().slice(0, 19).replace(/[-:]/g, '') + 'Z' + Math.random().toString(16).slice(2, 6);
const RUN = path.join(tmpdir(), 'martinapps-site-harness', RUNID);
const COPY = path.join(RUN, 'copy');
let RES = null, FIN = false, STOPPED = null, BADARG = null;

// ---------- launcher ----------
process.on('uncaughtException', (e) => finish(2, 'uncaught: ' + ((e && e.message) || e)));
process.on('unhandledRejection', (e) => finish(2, 'unhandled rejection: ' + ((e && e.message) || e)));
const args = process.argv.slice(2);
const opt = { full: false, withWorker: false, negative: false, ref: 'origin/main' };
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--full') opt.full = true;
  else if (args[i] === '--with-worker') opt.withWorker = true;
  else if (args[i] === '--negative') opt.negative = true;
  else if (args[i] === '--ref' && args[i + 1]) opt.ref = args[++i];
  else { BADARG = 'unknown or incomplete argument: ' + args[i]; break; }
}
mkdirSync(path.join(RUN, 'tmp'), { recursive: true });
mkdirSync(path.join(RUN, 'shots'), { recursive: true });
mkdirSync(COPY, { recursive: true });
RES = {
  commit: null, ref: opt.ref, root: null, dirty: false, dirty_note: '',
  command: process.argv.join(' '), started: new Date().toISOString(), finished: null,
  exit: 2, reason: 'started, did not finish', run_folder: RUN, negative: opt.negative,
  passed_line: null, score: null, scenarios: [],
  exclusions: ['--live (reads martinapps.dev)', 'Worker deploy and wrangler', 'Cloudflare login', 'anything in ai/',
    'no network beyond loopback', 'build-index and add-ids never run',
    ...(opt.full ? [] : ['full 59-page crawl (use --full)']),
    ...(opt.withWorker ? [] : ['contact worker (use --with-worker)'])],
};
writeRes();   // preliminary: overwritten on every exit path (normal, thrown, uncaught, timeout)
console.log('run folder: ' + RUN);
try {
  if (BADARG) throw new Error(BADARG);
  const r = await main(opt);
  finish(r.code, r.reason);
} catch (e) {
  finish(2, (e && e.stack) || String(e));
}

// ---------- result.json + the single exit ----------
function writeRes() { mkdirSync(RUN, { recursive: true }); writeFileSync(path.join(RUN, 'result.json'), JSON.stringify(RES, null, 2)); }
function finish(code, reason) {
  if (FIN) return; FIN = true;
  sweep();   // a browser sweep on every exit, normal or not
  RES ??= { scenarios: [] };
  const bad = RES.scenarios.find((x) => x.outcome === 'fail');
  if (bad && code !== 1) { reason = `${bad.name}: ${bad.reason}; then: ${reason}`; code = 1; }   // failure beats cannot-tell, also on timeout/exception paths
  RES.exit = code; RES.reason = reason; RES.finished = new Date().toISOString();
  writeRes();
  console.log('\nrun folder: ' + RUN);
  for (const s of RES.scenarios) console.log(`${s.outcome === 'pass' ? 'PASS' : s.outcome === 'fail' ? 'FAIL' : 'UNKNOWN'}  ${s.name}  ${s.reason || ''}`.trimEnd());
  console.log(`exit ${code}  ${reason}`);
  process.exit(code);
}
function record(name, outcome, reason, artifacts, extra = {}) {
  const s = { name, outcome, reason, artifacts, ...extra };
  RES.scenarios.push(s); return s;
}

// ---------- children: allowlisted env, log file, timeout kills the whole tree ----------
function kidEnv() {
  const env = {};
  for (const k of ['PATH', 'SystemRoot', 'windir', 'ComSpec', 'PATHEXT', 'USERPROFILE', 'HOMEDRIVE', 'HOMEPATH',
    'LOCALAPPDATA', 'APPDATA', 'ProgramFiles', 'ProgramFiles(x86)', 'ProgramData', 'CHROME'])
    if (process.env[k] !== undefined) env[k] = process.env[k];
  env.TEMP = env.TMP = env.TMPDIR = path.join(RUN, 'tmp');   // Chrome profiles land under the run's tmp
  return env;
}
function killTree(child) {
  if (!child || child.exitCode !== null) return;
  if (process.platform === 'win32') { try { spawnSync('taskkill', ['/PID', String(child.pid), '/T', '/F'], { stdio: 'ignore' }); } catch {} }
  else { try { process.kill(-child.pid, 'SIGKILL'); } catch {} try { child.kill('SIGKILL'); } catch {} }
}
// stop any chrome.exe/msedge.exe whose command line mentions this run-id (no other run matches)
function sweep() {
  if (process.platform !== 'win32') return;
  const leaf = RUNID.replace(/'/g, "''");
  try { spawnSync('powershell', ['-NoProfile', '-Command',
    `Get-CimInstance Win32_Process -Filter "Name='chrome.exe' OR Name='msedge.exe'" | Where-Object { $_.CommandLine -like '*${leaf}*' } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }`],
    { stdio: 'ignore', timeout: 20000 }); } catch {}
}
function runChild(name, cliArgs, timeoutMs) {
  return new Promise((resolve) => {
    const log = path.join(RUN, name + '.txt');
    const child = spawn(process.execPath, cliArgs, { cwd: COPY, env: kidEnv(), detached: process.platform !== 'win32' });
    let out = '', err = '', timedOut = false;
    child.stdout.on('data', (d) => { out += d; });
    child.stderr.on('data', (d) => { err += d; });
    child.on('error', (e) => { err += '\nspawn error: ' + e.message; });
    const to = setTimeout(() => { timedOut = true; killTree(child); sweep(); }, timeoutMs);
    child.on('close', (code) => {
      clearTimeout(to);
      writeFileSync(log, out + (err ? '\n--- stderr ---\n' + err : ''));
      resolve({ code: timedOut ? null : code, stdout: out, stderr: err, timedOut, log });
    });
  });
}
function pngs(dir) { return existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith('.png')).map((f) => path.join(dir, f)) : []; }
function timeoutMs() {
  const e = parseInt(process.env.MARTINAPPS_HARNESS_TIMEOUT_MS || '', 10);
  return Number.isInteger(e) && e > 0 ? e : 300000;   // env overrides ALL steps; else 300 s (900 s for --full)
}
function freePort() {
  return new Promise((resolve, reject) => {
    const srv = createServer();
    srv.once('error', reject);
    srv.listen(0, '127.0.0.1', () => { const p = srv.address().port; srv.close(() => resolve(p)); });
  });
}

// ---------- main: disposable copy, then the scenarios in order (no retries) ----------
export async function main(opt) {
  const T = timeoutMs(), TFULL = T !== 300000 ? T : 900000;
  // prerequisites before anything spawns: ref resolves, tar exists, Chrome/Edge exists
  const rev = spawnSync('git', ['-C', ROOT, 'rev-parse', '--verify', opt.ref]);
  if (rev.status !== 0) throw new Error('git ref does not resolve: ' + opt.ref);
  RES.commit = spawnSync('git', ['-C', ROOT, 'rev-parse', opt.ref]).stdout.toString().trim();
  if (spawnSync('tar', ['--version'], { stdio: 'ignore' }).status !== 0) throw new Error('tar not found');
  const BROWSERS = ['C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', 'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe', '/usr/bin/google-chrome', '/usr/bin/chromium', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'];
  if (!process.env.CHROME && !BROWSERS.some(existsSync)) throw new Error('no Chrome or Edge found (set CHROME=path)');
  // the disposable copy: git archive + tar into <run>/copy (never the live checkout)
  const tarFile = path.join(RUN, 'copy.tar');
  const arc = spawnSync('git', ['-C', ROOT, 'archive', '--format=tar', '--output', tarFile, opt.ref]);
  if (arc.status !== 0) throw new Error('git archive failed: ' + arc.stderr);
  const untar = spawnSync('tar', ['-xf', '../copy.tar'], { cwd: COPY })   // relative paths: GNU tar reads 'C:' as a host name;
  if (untar.status !== 0) throw new Error('tar -xf failed: ' + untar.stderr);
  RES.root = COPY;
  RES.dirty_note = `tested tree is a git archive of ${opt.ref}`;
  // --negative: flip the first query's expected answer in the COPY only; score must then exit 1
  if (opt.negative) {
    const qf = path.join(COPY, '_search', 'queries.json');
    const q = JSON.parse(readFileSync(qf, 'utf8'));
    for (const x of q.queries.slice(0, 6)) x.top = '/__harness-negative__';   // 6 wrong answers: drops first-place below the bar of 68
    writeFileSync(qf, JSON.stringify(q, null, 2) + '\n');
  }
  await stepSearch(T);
  if (!STOPPED) await stepSupport(T);
  if (!STOPPED) await stepUnit(T);
  if (!STOPPED) await stepScore(T);
  if (opt.withWorker && !STOPPED) await stepWorker();
  if (opt.full && !STOPPED) await stepFull(TFULL);
  sweep();
  const fails = RES.scenarios.filter((s) => s.outcome === 'fail');
  const unknowns = RES.scenarios.filter((s) => s.outcome === 'unknown');
  if (fails.length) return { code: 1, reason: `${fails[0].name}: ${fails[0].reason}` + (STOPPED ? `; then ${STOPPED}` : '') };
  if (STOPPED) return { code: 2, reason: STOPPED };
  if (unknowns.length) return { code: 2, reason: `${unknowns[0].name}: ${unknowns[0].reason}` };
  return { code: 0, reason: `all ${RES.scenarios.length} scenarios passed` };
}

async function stepSearch(T) {
  const dir = path.join(RUN, 'shots', 'search');
  const r = await runChild('search', ['_search/harness.mjs', '--shots', dir], T);
  if (r.timedOut) { record('search', 'unknown', 'timeout', [r.log]); STOPPED = 'timeout: search'; return; }
  const pass = (r.stdout.match(/^PASS  /gm) || []).length, fail = (r.stdout.match(/^FAIL  /gm) || []).length;
  const need = 'PASS  Enter opens the selected answer itself (restore purchases -> BoardBound support FAQ)';
  const line = r.stdout.split('\n').find((l) => l.startsWith(need));
  if (line) RES.passed_line = line;   // quoted verbatim in result.json
  const shots = pngs(dir);
  let outcome, reason;
  if (r.code === null || r.code > 1) { outcome = 'unknown'; reason = 'exit ' + r.code; }
  else if (r.code === 1) { outcome = 'fail'; reason = `${fail} of ${pass + fail} checks failed`; }
  else if (!line) { outcome = 'fail'; reason = 'required PASS line missing: ' + need; }
  else if (!shots.length) { outcome = 'fail'; reason = 'no screenshots'; }
  else { outcome = 'pass'; reason = `${pass}/${pass + fail} checks passed`; }
  record('search', outcome, reason, [r.log, ...shots], { pass_count: pass, fail_count: fail });
}

async function stepSupport(T) {
  const dir = path.join(RUN, 'shots', 'support');
  const r = await runChild('support-page', ['_test/site-check.mjs', '--only', '/boardbound/support.html', '--json', '--shots', dir], T);
  const shots = pngs(dir);
  if (r.timedOut) { record('support-page', 'unknown', 'timeout', [r.log, ...shots]); STOPPED = 'timeout: support-page'; return; }
  let j = null; try { j = JSON.parse(r.stdout); } catch {}
  const bad = ((j && j.findings) || []).filter((f) => f.kind !== 'note');
  let outcome, reason;
  if (r.code === null || r.code > 1) { outcome = 'unknown'; reason = 'exit ' + r.code; }
  else if (r.code === 1) { outcome = 'fail'; reason = `${bad.length} non-note finding(s): ` + bad.slice(0, 3).map((f) => f.msg).join(' | '); }
  else if (!j) { outcome = 'unknown'; reason = 'stdout was not JSON'; }
  else if (JSON.stringify(j.pages) !== JSON.stringify(['/boardbound/support.html'])) { outcome = 'fail'; reason = 'pages = ' + JSON.stringify(j.pages); }
  else if (!shots.length) { outcome = 'fail'; reason = 'no screenshots'; }
  else { outcome = 'pass'; reason = 'page clean (notes allowed)'; }
  record('support-page', outcome, reason, [r.log, ...shots]);
}

async function stepUnit(T) {
  const r = await runChild('unit-tests', ['--test', '--test-reporter=tap',
    '_test/go-links.test.mjs', '_test/holiday.test.mjs', '_search/search.test.mjs', '_contact-worker/worker.test.mjs'], T);
  if (r.timedOut) { record('unit-tests', 'unknown', 'timeout', [r.log]); STOPPED = 'timeout: unit-tests'; return; }
  const g = (re) => { const m = r.stdout.match(re); return m ? +m[1] : null; };
  const totals = { tests: g(/# tests (\d+)/), pass: g(/# pass (\d+)/), fail: g(/# fail (\d+)/) ?? 0 };
  let outcome, reason;
  if (r.code === null || r.code > 1) { outcome = 'unknown'; reason = 'exit ' + r.code; }
  else if (r.code === 1) { outcome = 'fail'; reason = `${totals.fail} of ${totals.tests} tests failed`; }
  else if (totals.tests === null) { outcome = 'unknown'; reason = 'no TAP summary parsed'; }
  else { outcome = 'pass'; reason = `${totals.pass}/${totals.tests} tests passed`; }
  record('unit-tests', outcome, reason, [r.log], { totals });
}

async function stepScore(T) {
  const r = await runChild('score', ['_search/score.mjs'], T);
  if (r.timedOut) { record('score', 'unknown', 'timeout', [r.log]); STOPPED = 'timeout: score'; return; }
  const m = r.stdout.match(/^== .*?: right page first (\d+)\/(\d+) \((\d+)%\), in top 3 (\d+)\/\d+/m);
  const meets = /frozen set: meets the bar/.test(r.stdout);
  RES.score = m ? { top1: +m[1], top3: +m[4], n: +m[2], bar: { top1: 68, top3: 73 }, meets_bar: meets } : null;
  let outcome, reason;
  if (r.code === null || r.code > 1) { outcome = 'unknown'; reason = 'exit ' + r.code; }
  else if (r.code === 1) { outcome = 'fail'; reason = RES.score ? `below the bar: ${RES.score.top1}/${RES.score.n} first, ${RES.score.top3}/${RES.score.n} in top 3` : 'below the bar'; }
  else if (!m || !meets) { outcome = 'fail'; reason = !m ? 'no score line parsed' : 'exit 0 but "meets the bar" line missing'; }
  else { outcome = 'pass'; reason = `${RES.score.top1}/${RES.score.n} first, ${RES.score.top3}/${RES.score.n} in top 3; bar met`; }
  record('score', outcome, reason, [r.log]);
}

async function stepWorker() {
  const log = path.join(RUN, 'worker.txt');
  const port = await freePort();
  const child = spawn(process.execPath, ['_contact-worker/harness.mjs', String(port)], { cwd: COPY, env: kidEnv(), detached: process.platform !== 'win32' });
  let out = '';
  child.stdout.on('data', (d) => { out += d; });
  child.stderr.on('data', (d) => { out += d; });
  child.on('error', (e) => { out += '\nspawn error: ' + e.message; });
  let outcome = 'unknown', reason = 'worker did not answer within 10 s';   // cannot start = unknown
  try {
    const base = `http://127.0.0.1:${port}`;
    let page = null; const t0 = Date.now();
    while (Date.now() - t0 < 10000 && page === null) {
      try { const res = await fetch(base + '/support/'); if (res.status === 200) page = await res.text(); } catch {}
      if (page === null) await sleep(250);
    }
    if (page !== null) {   // it answered; from here a wrong answer is a fail, and nothing is ever sent
      const sent = await (await fetch(base + '/__sent')).json();
      if (!page.includes('data-endpoint="/contact"')) { outcome = 'fail'; reason = '/support/ lacks data-endpoint="/contact"'; }
      else if (JSON.stringify(sent) !== '[]') { outcome = 'fail'; reason = '/__sent not empty: ' + JSON.stringify(sent); }
      else { outcome = 'pass'; reason = '/support/ 200 with the form wired to /contact; /__sent empty'; }
    }
  } catch (e) { outcome = 'unknown'; reason = 'probe error: ' + e.message; }
  finally { killTree(child); writeFileSync(log, out); }
  record('worker', outcome, reason, [log]);
}

async function stepFull(T) {
  const dir = path.join(RUN, 'shots', 'full');
  const r = await runChild('full-site', ['_test/site-check.mjs', '--json', '--shots', dir], T);
  const art = [r.log, ...pngs(dir)];
  if (r.timedOut) { record('full-site', 'unknown', 'timeout', art); STOPPED = 'timeout: full-site'; return; }
  let j = null; try { j = JSON.parse(r.stdout); } catch {}
  const bad = ((j && j.findings) || []).filter((f) => f.kind !== 'note');
  let outcome, reason;
  if (r.code === null || r.code > 1) { outcome = 'unknown'; reason = 'exit ' + r.code; }
  else if (r.code === 1) { outcome = 'fail'; reason = `${bad.length} non-note finding(s)`; }
  else if (!j) { outcome = 'unknown'; reason = 'stdout was not JSON'; }
  else { outcome = 'pass'; reason = 'all pages clean (notes allowed)'; }
  record('full-site', outcome, reason, art);
}

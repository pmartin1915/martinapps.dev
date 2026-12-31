// The page scenes match _scenes/scenes.mjs, and the Builder is on no page of a clinical app (BoardBound, Burn Wizard).
import {test} from 'node:test';import assert from 'node:assert/strict';import {spawnSync} from 'node:child_process';import {readdirSync,readFileSync} from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
test('every page carries the current scene',()=>{const r=spawnSync(process.execPath,[path.join(ROOT,'_scenes/build.mjs'),'--check'],{encoding:'utf8'});assert.equal(r.status,0,r.stdout+r.stderr)});
test('no Builder on the clinical apps\' pages',()=>{for(const d of['boardbound','burn-wizard'])for(const f of readdirSync(path.join(ROOT,d)).filter(f=>f.endsWith('.html')))assert.doesNotMatch(readFileSync(path.join(ROOT,d,f),'utf8'),/data-builder|builder-lite\.js|assets\/(builder|scenes|app-scenes)\.js/,d+'/'+f)});

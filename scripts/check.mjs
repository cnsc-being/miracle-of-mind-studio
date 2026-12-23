import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { readdir } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import { resolve, relative } from 'node:path';
import { DESIGNS } from '../src/designs/catalog.js';
import { createZip } from '../src/core/zip.js';
import { eventSlug } from '../src/core/event-profiles.js';

const root=process.cwd();
async function walk(dir){const out=[];for(const entry of await readdir(resolve(root,dir),{withFileTypes:true})){const path=`${dir}/${entry.name}`;if(entry.isDirectory())out.push(...await walk(path));else out.push(path);}return out;}
const jsFiles=(await walk('src')).filter(x=>x.endsWith('.js')).concat(['assets/lib/heic-loader.js']);
for(const file of jsFiles){const result=spawnSync(process.execPath,['--check',file],{cwd:root,encoding:'utf8'});assert.equal(result.status,0,`Syntax error in ${file}: ${result.stderr}`);}
const html=readFileSync(resolve(root,'index.html'),'utf8'),app=readFileSync(resolve(root,'src/app.js'),'utf8');
const ids=new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(match=>match[1]));
const missing=[...new Set([...app.matchAll(/\$\(['"]([^'"]+)['"]\)/g)].map(match=>match[1]))].filter(id=>!ids.has(id));
assert.deepEqual(missing,[],'Every app DOM id must exist in index.html.');
assert.ok(app.includes('async function refreshPhotoThumbnail'), 'Batch mode must render composed photo thumbnails.');
assert.ok(app.includes('refreshBatchPreviews(state.photos.filter(photo=>ids.has(photo.id)))'), 'Applying a bulk design must refresh the affected thumbnails.');
assert.ok(app.includes('photo.previewDirty=true'), 'Single-editor and batch changes must mark gallery previews stale.');
for(const design of DESIGNS){if(design.src)assert.ok(existsSync(resolve(root,design.src)),`Missing design artwork: ${design.src}`);if(design.thumb&&!design.thumb.startsWith('assets/frames/'))assert.ok(existsSync(resolve(root,design.thumb)),`Missing design thumbnail: ${design.thumb}`);}
const indexFiles=['src/event-mode.css','src/core/event-profiles.js','src/core/zip.js'];
for(const file of indexFiles)assert.ok(existsSync(resolve(root,file)),`Missing new feature file: ${file}`);
assert.equal(eventSlug('World Meditation Day 2026'),'world-meditation-day-2026');
const archive=await createZip([
 {name:'demo/hello.txt',blob:new Blob(['hello'],{type:'text/plain'})},
 {name:'demo/second.txt',blob:new Blob(['batch export'],{type:'text/plain'})}
]);
const bytes=new Uint8Array(await archive.arrayBuffer()),view=new DataView(bytes.buffer);
assert.equal(view.getUint32(0,true),0x04034b50,'ZIP local-file header signature is valid.');
assert.equal(view.getUint32(14,true),0x3610a686,'ZIP CRC32 for the first file is valid.');
assert.equal(view.getUint32(bytes.length-22,true),0x06054b50,'ZIP end-of-central-directory signature is valid.');
assert.equal(view.getUint16(bytes.length-12,true),2,'ZIP contains both test entries.');
console.log(`Checks passed: ${jsFiles.length} JS files, ${DESIGNS.length} designs, DOM ids, local assets and ZIP archive.`);

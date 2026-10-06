const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),ui=path.join(root,'ui');
const html=fs.readFileSync(path.join(ui,'index.html'),'utf8');
const refs=[...html.matchAll(/(?:src|href)=(?:"([^"]+)"|([^\s>]+))/g)].map(match=>match[1]||match[2]).filter(ref=>!ref.includes('://'));
for(const ref of refs)assert.ok(fs.existsSync(path.join(ui,ref)),`Missing bundled asset ${ref}`);
const brushes=fs.readFileSync(path.join(root,'vendor/klecks/src/app/script/klecks/brushes-ui/brushes-ui.ts'),'utf8');
const brushNames=[...brushes.matchAll(/^\s+(\w+Brush):/gm)].map(match=>match[1]);assert.deepEqual(brushNames,['penBrush','eraserBrush']);
const entry=fs.readFileSync(path.join(root,'vendor/klecks/src/diary.ts'),'utf8');assert.ok(entry.includes('project:serializeProject()'));assert.ok(entry.includes("invoke('save_entry'"));assert.ok(entry.includes("canvas.toDataURL('image/webp'"));
const config=JSON.parse(fs.readFileSync(path.join(root,'tauri.conf.json'),'utf8').replace(/^\uFEFF/,''));assert.equal(config.app.windows[0].dragDropEnabled,false);assert.ok(config.app.security.csp.includes("style-src 'self' 'unsafe-inline'"));
console.log('Passed: all entrypoint assets exist, only first brush + eraser, layered drafts and native save bridge bundled, native image-drop and required styles enabled.');


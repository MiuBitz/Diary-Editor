// Checks the actual frontend's native bridge without writing to the diary.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const elements=new Map();
function element(id){if(!elements.has(id))elements.set(id,{value:'',textContent:'',disabled:false,children:[],replaceChildren(...nodes){this.children=nodes;},append(node){this.children.push(node);},setAttribute(){},click(){},getBoundingClientRect(){return {left:0,top:0,width:1400,height:1800};}});return elements.get(id);}
const context2d={fillRect(){},getImageData(){return {};},putImageData(){},drawImage(){}};
Object.assign(element('canvas'),{width:1400,height:1800,getContext:()=>context2d,toDataURL:type=>`data:${type};base64,${Buffer.from(type==='image/webp'?'RIFF0000WEBP':'PNG').toString('base64')}`});
element('quality').value='90';
const calls=[];
const sandbox={console,setTimeout,clearTimeout,fetch,createImageBitmap:async()=>({close(){}}),document:{getElementById:element,createElement:()=>element('created-'+Math.random()),querySelectorAll:()=>[...elements.values()]},window:{__TAURI__:{core:{invoke:async(name,args)=>{calls.push({name,args});if(name==='get_state')return {folder:'F:\\Other projects\\Diary\\Miu Diary',tags:['Journal'],draft:null};if(name==='save_entry')return 'img/2026/10/2026_10_06_1.webp';}},window:{getCurrentWindow:()=>({onCloseRequested:async()=>{},destroy:async()=>{}})}}}};
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync('ui/journal-core.js','utf8'),sandbox);
vm.runInContext(fs.readFileSync('ui/tags.js','utf8'),sandbox);
vm.runInContext(fs.readFileSync('ui/journal.js','utf8'),sandbox);
(async()=>{
 await new Promise(resolve=>setImmediate(resolve));
 element('date').value='2026-10-06';element('tag').value='Custom "tag"';element('notes').value='සිංහල\n"quote"';element('links').value='https://example.com\n\nhttps://example.org';
 await element('save').onclick();
 const saved=calls.find(call=>call.name==='save_entry');assert.ok(saved,'Save reaches native Rust command');
 assert.equal(saved.args.entry.date,'2026-10-06');assert.deepEqual(Array.from(saved.args.entry.tags),['Custom "tag"']);assert.equal(saved.args.entry.notes,'සිංහල\n"quote"');assert.equal(saved.args.entry.links.length,2);assert.ok(saved.args.image.startsWith('data:image/webp;base64,'));
 const drafts=calls.filter(call=>call.name==='save_draft');assert.equal(drafts.length,2);assert.equal(drafts[0].args.draft.notes,'සිංහල\n"quote"');assert.equal(drafts[1].args.draft.notes,'');assert.ok(element('status').textContent.startsWith('Added img/'));assert.equal(element('save').disabled,false);
 const count=calls.filter(call=>call.name==='save_entry').length;element('date').value='2026-02-30';await element('save').onclick();assert.equal(calls.filter(call=>call.name==='save_entry').length,count);
 console.log('Passed: native save bridge, pending custom tag, Unicode notes, links, WebP payload, draft before save, fresh draft after save, invalid date guard.');
})().catch(error=>{console.error(error);process.exitCode=1;});

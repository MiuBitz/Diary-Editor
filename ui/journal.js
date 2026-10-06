'use strict';
const $=id=>document.getElementById(id), canvas=$('canvas'),ctx=canvas.getContext('2d');
let folder=null,db=true,tags=[],mode='pen',stroke=null,activePointer=null,history=[],future=[],timer,busy=false,dirty=false,revision=0;
const suggestions=new Set(typeof ALL_TAGS==='undefined'?[]:ALL_TAGS);
function status(message){$('status').textContent=message;}
function today(){const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');}
$('date').value=today();
function white(){ctx.fillStyle='#ffffff';ctx.fillRect(0,0,canvas.width,canvas.height);}
white();
function snapshot(){history.push(ctx.getImageData(0,0,canvas.width,canvas.height));if(history.length>15)history.shift();future=[];}
function changed(){dirty=true;revision++;clearTimeout(timer);timer=setTimeout(()=>storeDraft().catch(()=>{}),700);}
function metadata(){return {date:$('date').value,tags:[...tags],notes:$('notes').value,links:$('links').value};}
function blob(type='image/png',quality=1){return new Promise((resolve,reject)=>canvas.toBlob(value=>value?resolve(value):reject(new Error('Image encoding failed.')),type,quality));}
const invoke=window.__TAURI__.core.invoke;
let draftQueue=Promise.resolve();
async function storeDraft(){
 const data={...metadata(),image:canvas.toDataURL('image/png')};
 const work=draftQueue.catch(()=>{}).then(()=>invoke('save_draft',{draft:data}));draftQueue=work;
 try{await work;$('draft-status').textContent='Draft saved on disk at '+new Date().toLocaleTimeString();}
 catch(error){$('draft-status').textContent='Draft could not be saved: '+String(error);throw error;}
}
async function paint(image){const bitmap=await createImageBitmap(image);ctx.drawImage(bitmap,0,0,canvas.width,canvas.height);bitmap.close();}
function renderTags(){for(const id of ['selected','suggested'])$(id).replaceChildren();for(const tag of tags){const button=document.createElement('button');button.textContent='× '+tag;button.onclick=()=>{tags=tags.filter(t=>t!==tag);renderTags();changed();};$('selected').append(button);}for(const tag of [...suggestions].filter(t=>!tags.includes(t)&&t.toLowerCase().includes($('tag').value.toLowerCase())).sort().slice(0,12)){const button=document.createElement('button');button.textContent='+ '+tag;button.onclick=()=>addTag(tag);$('suggested').append(button);}const options=[...suggestions].sort().map(tag=>{const option=document.createElement('option');option.value=tag;return option;});$('tag-options').replaceChildren(...options);}
$('tag').oninput=renderTags;
function addTag(value){const tag=value.trim();if(tag&&!tags.includes(tag)){tags.push(tag);suggestions.add(tag);renderTags();changed();}$('tag').value='';}
$('tag').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();addTag(e.target.value);}};
for(const id of ['date','notes','links','quality'])$(id).oninput=changed;
for(const tool of ['pen','eraser'])$(tool).onclick=()=>{mode=tool;for(const id of ['pen','eraser'])$(id).setAttribute('aria-pressed',String(id===mode));};
function point(e){const r=canvas.getBoundingClientRect();return {x:(e.clientX-r.left)*canvas.width/r.width,y:(e.clientY-r.top)*canvas.height/r.height};}
function draw(e){const p=point(e);ctx.strokeStyle=mode==='eraser'?'#ffffff':$('color').value;ctx.fillStyle=ctx.strokeStyle;ctx.lineWidth=Number($('size').value)*(mode==='eraser'?4:1)*(e.pointerType==='pen'?Math.max(.2,e.pressure)*1.6:1);ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(stroke.x,stroke.y);ctx.lineTo(p.x,p.y);ctx.stroke();stroke=p;}
canvas.onpointerdown=e=>{if(busy||e.pointerType==='touch'||e.button!==0)return;e.preventDefault();snapshot();canvas.setPointerCapture(e.pointerId);activePointer=e.pointerId;stroke=point(e);draw(e);ctx.beginPath();ctx.arc(stroke.x,stroke.y,ctx.lineWidth/2,0,Math.PI*2);ctx.fill();};
canvas.onpointermove=e=>{if(!stroke||e.pointerId!==activePointer)return;for(const event of e.getCoalescedEvents?e.getCoalescedEvents():[e])draw(event);};
function finish(e){if(stroke&&e.pointerId===activePointer){stroke=null;activePointer=null;changed();}}
canvas.onpointerup=finish;canvas.onpointercancel=finish;canvas.onlostpointercapture=finish;
$('undo').onclick=()=>{if(!history.length)return;future.push(ctx.getImageData(0,0,canvas.width,canvas.height));ctx.putImageData(history.pop(),0,0);changed();};
$('redo').onclick=()=>{if(!future.length)return;history.push(ctx.getImageData(0,0,canvas.width,canvas.height));ctx.putImageData(future.pop(),0,0);changed();};
$('clear').onclick=()=>{snapshot();white();changed();};
$('import').onclick=()=>$('image').click();
$('image').onchange=async e=>{const file=e.target.files[0];if(!file)return;try{const bitmap=await createImageBitmap(file);snapshot();white();const scale=Math.min(canvas.width/bitmap.width,canvas.height/bitmap.height);ctx.drawImage(bitmap,0,0,bitmap.width*scale,bitmap.height*scale);bitmap.close();const match=file.name.match(/(\d{4})_(\d{2})_(\d{2})/);if(match&&JournalCore.validDate(match.slice(1).join('-')))$('date').value=match.slice(1).join('-');changed();status('Image imported. Add tags, then save it to your diary.');}catch(error){status('Could not import image: '+error.message);}e.target.value='';};
$('download').onclick=async()=>{try{const saved=await invoke('export_drawing',{image:canvas.toDataURL('image/png'),date:$('date').value||today()});if(saved)status('Drawing exported to '+saved);}catch(error){status('Could not export drawing: '+String(error));}};

async function refresh(){
 const state=await invoke('get_state');folder=state.folder;for(const tag of state.tags)suggestions.add(tag);renderTags();
 $('folder-path').textContent=folder;status(state.warning||'Ready. Add to diary saves directly into your configured project.');return state;
}
$('connect').onclick=async()=>{try{const picked=await invoke('change_folder');if(picked)await refresh();}catch(error){status(String(error));}};
$('save').onclick=async()=>{
 if(busy)return;addTag($('tag').value);if(!JournalCore.validDate($('date').value)){status('Please choose a valid date.');return;}
 busy=true;clearTimeout(timer);const controls=[...document.querySelectorAll('button,input,textarea')];controls.forEach(el=>el.disabled=true);let committed=false;
 try{
  await storeDraft();const data=metadata();const image=canvas.toDataURL('image/webp',Number($('quality').value)/100);
  if(!image.startsWith('data:image/webp;'))throw new Error('WebP encoding is unavailable.');
  const entry={path:'',date:data.date,tags:data.tags,notes:data.notes,links:data.links.split('\n').map(x=>x.trim()).filter(Boolean)};
  const saved=await invoke('save_entry',{entry,image});committed=true;
  white();tags=[];$('notes').value='';$('links').value='';$('date').value=today();history=[];future=[];renderTags();revision++;dirty=false;
  await storeDraft();status('Added '+saved+'. Diary updated. Publish through GitHub as usual.');
 }catch(error){status((committed?'Entry saved, but draft reset failed: ':'Could not save: ')+String(error));}
 finally{busy=false;controls.forEach(el=>el.disabled=false);}
};
// Save on close as well as after each change. Close waits for the native draft write.
let closing=false;
window.__TAURI__.window.getCurrentWindow().onCloseRequested(async event=>{
 if(closing)return;event.preventDefault();if(busy){status('Please wait for the diary save to finish before closing.');return;}
 clearTimeout(timer);try{await storeDraft();closing=true;await window.__TAURI__.window.getCurrentWindow().destroy();}
 catch(error){status('Draft could not be saved. Keep the window open or download your drawing. '+String(error));}
});
(async()=>{try{const state=await refresh();if(state.draft){const draft=state.draft;await paint(await (await fetch(draft.image)).blob());tags=draft.tags||[];for(const id of ['date','notes','links'])$(id).value=draft[id]||'';renderTags();$('draft-status').textContent='Previous draft restored from disk.';}}catch(error){status('Could not load the saved configuration or draft: '+String(error));}})();




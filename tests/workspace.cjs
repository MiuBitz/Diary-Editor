// Real Klecks canvas/UI test with a simulated native bridge. No real diary writes.
const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),assert=require('node:assert/strict');
const {chromium}=require(process.env.MIU_PLAYWRIGHT_MODULE||'playwright');
const root=path.resolve(__dirname,'..'),ui=path.join(root,'ui');
let draft=null,saved=null,closed=false;const errors=[];
const server=http.createServer((req,res)=>{const name=new URL(req.url,'http://localhost').pathname;const target=path.resolve(ui,'.'+(name==='/'?'/index.html':name));if(!target.startsWith(ui+path.sep)){res.writeHead(403);return res.end();}fs.readFile(target,(error,data)=>{if(error){res.writeHead(404);return res.end();}const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.woff2':'font/woff2'};res.setHeader('Content-Type',types[path.extname(target)]||'application/octet-stream');res.end(data);});});
const wait=async(fn)=>{for(let i=0;i<100;i++){if(fn())return;await new Promise(resolve=>setTimeout(resolve,100));}throw new Error('Timed out waiting for draft write');};
(async()=>{
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const browser=await chromium.launch({executablePath:process.env.MIU_TEST_BROWSER||'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',headless:true});
 try{
  const page=await browser.newPage({viewport:{width:1440,height:1000}});page.on('pageerror',error=>errors.push(String(error)));
  await page.exposeFunction('miuInvoke',async(name,args)=>{
   if(name==='get_state')return {folder:'TEST DIARY ONLY',tags:['Journal','Life'],draft,warning:''};
   if(name==='save_draft'){draft=args.draft;return;}
   if(name==='save_entry'){saved=args;return 'img/2099/12/2099_12_31_1.webp';}
   if(name==='export_drawing')return 'test.png';
  });
  await page.addInitScript(()=>{window.__TAURI__={core:{invoke:(name,args)=>window.miuInvoke(name,args)},window:{getCurrentWindow:()=>({onCloseRequested:async handler=>{window.miuCloseHandler=handler;},destroy:async()=>{window.miuTestClosed=true;}})}};});
  await page.goto(`http://127.0.0.1:${server.address().port}/`);
  await page.locator('#miu-journal-button').waitFor();await page.locator('#miu-journal-button').click();await page.locator('#miu-notes').fill('initial');await page.locator('#miu-notes').fill('');await page.locator('#miu-close').click();await wait(()=>draft?.project);
  assert.equal(draft.project.layers.length,1);assert.equal(draft.project.width,969);assert.equal(draft.project.height,969);const originalImage=draft.project.layers[0].image;
  // The largest canvas is the drawing viewport, rather than color controls or thumbnails.
  const canvases=await page.locator('canvas').all();let board=null;
  for(const canvas of canvases){const box=await canvas.boundingBox();if(box&&box.width>600&&box.height>600&&(!board||box.width*box.height>board.width*board.height))board=box;}
  assert.ok(board,'Drawing viewport exists');
  await page.mouse.move(board.x+board.width*.35,board.y+board.height*.35);await page.mouse.down();await page.mouse.move(board.x+board.width*.55,board.y+board.height*.5,{steps:12});await page.mouse.up();
  await wait(()=>draft?.project.layers[0].image!==originalImage);
  assert.ok(await page.getByTitle('Pen',{exact:true}).count());assert.ok(await page.getByTitle('Eraser [E]',{exact:true}).count());assert.equal(await page.getByTitle('Smudge',{exact:true}).count(),0);
  const image=fs.readFileSync(path.join(root,'vendor/klecks/src/app/img/klecks-logo.png'));
  await page.locator('input[type=file]').first().setInputFiles({name:'2099_12_31_fixture.png',mimeType:'image/png',buffer:image});
  await page.getByRole('button',{name:/As Layer/i}).click();
  await page.getByRole('button',{name:'Ok',exact:true}).click();await wait(()=>draft?.project.layers.length===2);assert.equal(await page.locator('#miu-date').inputValue(),'2099-12-31');
  const before=draft.project.layers.map(layer=>layer.image);
  await page.reload();await page.locator('#miu-journal-button').waitFor();await wait(()=>draft?.project.layers.length===2);
  assert.deepEqual(draft.project.layers.map(layer=>layer.image),before,'Layer images survive draft restore');
  await page.getByTitle('Layers',{exact:true}).click();
  await page.getByTitle('New Layer',{exact:true}).click();await wait(()=>draft?.project.layers.length===3);await page.getByText(draft.project.layers[1].name,{exact:true}).last().click();
  await page.getByTitle('Edit',{exact:true}).click();
  assert.ok(await page.getByRole('button',{name:/Crop\/Extend/}).count());assert.ok(await page.getByRole('button',{name:/^icon Transform$|^Transform$/}).count());
  await page.getByRole('button',{name:/Crop\/Extend/}).click();
  await page.locator('input[name="crop-right"]').fill('-100');
  await page.getByRole('button',{name:'Ok',exact:true}).click();
  await wait(()=>draft?.project.width===869);const transformBefore=draft.project.layers[1].image;await page.getByRole('button',{name:/^icon Transform$|^Transform$/}).click();await page.locator('input[name="transform-rotation"]').fill('15');await page.getByRole('button',{name:'Ok',exact:true}).click();await wait(()=>draft?.project.layers[1].image!==transformBefore);
  await page.locator('#miu-journal-button').click();await page.locator('#miu-date').fill('2099-12-31');await page.locator('#miu-tag').fill('Custom "tag"');await page.locator('#miu-tag').press('Enter');await page.locator('#miu-notes').fill('සිංහල\n"quote"');await page.locator('#miu-links').fill('https://example.com\nhttps://example.org');
  await page.screenshot({path:path.join(root,'target/klecks-ui.png')});
  await page.locator('#miu-save').click();await wait(()=>saved);
  assert.equal(saved.entry.date,'2099-12-31');assert.deepEqual(saved.entry.tags,['Custom "tag"']);assert.equal(saved.entry.notes,'සිංහල\n"quote"');assert.equal(saved.entry.links.length,2);assert.ok(saved.image.startsWith('data:image/webp;base64,'));
  await page.locator('#miu-saved').waitFor();assert.equal(draft,null);assert.equal(await page.locator('#miu-notes').inputValue(),'සිංහල\n"quote"');
  await page.locator('#miu-keep-editing').click();await wait(()=>draft?.project.layers.length===3);assert.equal(draft.project.width,869);assert.equal(draft.notes,'සිංහල\n"quote"');
  await page.locator('#miu-notes').fill('continued editing');await wait(()=>draft?.notes==='continued editing');
  await page.locator('#miu-save').click();await page.locator('#miu-saved').waitFor();assert.equal(saved.entry.notes,'continued editing');
  await page.locator('#miu-start-new').click();await page.locator('#miu-journal-button').waitFor();await page.locator('#miu-journal-button').click();assert.equal(await page.locator('#miu-notes').inputValue(),'');
  await page.locator('#miu-notes').fill('new draft');await wait(()=>draft?.notes==='new draft');assert.equal(draft.project.width,969);assert.equal(draft.project.height,969);assert.equal(draft.project.layers.length,1);
  assert.deepEqual(errors,[],'No browser runtime errors');
  console.log('Passed: pen, layers, restore, crop/transform, WebP save, saved popup, continued editing and autosave, fresh 969-square canvas; zero runtime errors.');
 }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;}).finally(()=>server.close());



// Real Klecks canvas/UI test with a simulated native bridge. No real diary writes.
const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),assert=require('node:assert/strict');
const {chromium}=require(process.env.MIU_PLAYWRIGHT_MODULE||'playwright');
const root=path.resolve(__dirname,'..'),ui=path.join(root,'ui');
let draft=null,saved=null,closed=false,codeOpens=0,diaryOpens=0;const errors=[];
const server=http.createServer((req,res)=>{const name=new URL(req.url,'http://localhost').pathname;const target=path.resolve(ui,'.'+(name==='/'?'/index.html':name));if(!target.startsWith(ui+path.sep)){res.writeHead(403);return res.end();}fs.readFile(target,(error,data)=>{if(error){res.writeHead(404);return res.end();}const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.woff2':'font/woff2'};res.setHeader('Content-Type',types[path.extname(target)]||'application/octet-stream');res.end(data);});});
const wait=async(fn)=>{for(let i=0;i<100;i++){if(fn())return;await new Promise(resolve=>setTimeout(resolve,100));}throw new Error('Timed out waiting for draft write');};
(async()=>{
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const browser=await chromium.launch({executablePath:process.env.MIU_TEST_BROWSER||'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',headless:true});
 try{
  const page=await browser.newPage({viewport:{width:1440,height:1000}});page.on('pageerror',error=>errors.push(String(error)));
  await page.exposeFunction('miuInvoke',async(name,args)=>{
   if(name==='get_state')return {folder:'TEST DIARY ONLY',tags:['Journal','Life'],draft,warning:''};
   if(name==='get_diary_source')return fs.readFileSync(path.join(root,'../Miu Diary/entries.js'),'utf8');
   if(name==='save_draft'){draft=args.draft;return;}
   if(name==='save_entry'){saved=args;return 'img/2099/12/2099_12_31_1.webp';}
   if(name==='export_drawing')return 'test.png';
   if(name==='open_diary_in_vscode'){codeOpens++;return;}
   if(name==='show_diary'){diaryOpens++;return;}
  });
  await page.addInitScript(()=>{window.__TAURI__={core:{invoke:(name,args)=>window.miuInvoke(name,args)},window:{getCurrentWindow:()=>({onCloseRequested:async handler=>{window.miuCloseHandler=handler;},destroy:async()=>{window.miuTestClosed=true;}})}};});
  await page.goto(`http://127.0.0.1:${server.address().port}/`);
  await page.locator('body > .g-root:not(.top-overlay)').waitFor();assert.equal(await page.locator('#miu-quick-save').count(),0);assert.equal(await page.locator('.miu-top-row button').count(),4);assert.equal(await page.getByRole('button',{name:'Add to diary',exact:true}).isVisible(),true);
  assert.equal(saved,null,'Opening the workspace does not save an entry');assert.equal(await page.getByRole('button',{name:'Edit journal',exact:true}).count(),0);
  await page.getByRole('button',{name:'Open diary in VS Code',exact:true}).click();assert.equal(codeOpens,1);assert.equal(saved,null,'Opening VS Code does not save an entry');
  await page.getByRole('button',{name:'Show diary',exact:true}).click();assert.equal(diaryOpens,1);assert.equal(saved,null,'Showing diary does not save an entry');
  const sidebar=await page.locator('#miu-journal').boundingBox(),tools=await page.locator('.kl-toolspace--left').boundingBox();assert.ok(sidebar&&tools);assert.equal(sidebar.x,1120);assert.equal(sidebar.width,320);assert.equal(tools.x,0);
  await page.locator('#miu-notes').fill('initial');await page.locator('#miu-notes').fill('');await wait(()=>draft?.project);
  assert.equal(draft.project.layers.length,1);assert.equal(draft.project.width,969);assert.equal(draft.project.height,969);const originalImage=draft.project.layers[0].image;
  // The largest canvas is the drawing viewport, rather than color controls or thumbnails.
  const canvases=await page.locator('canvas').all();let board=null;
  for(const canvas of canvases){const box=await canvas.boundingBox();if(box&&box.width>600&&box.height>600&&(!board||box.width*box.height>board.width*board.height))board=box;}
  assert.ok(board,'Drawing viewport exists');
  assert.ok(board.x>=270&&board.x+board.width<=sidebar.x+1,'Canvas fits between tools and journal');
  await page.mouse.move(board.x+board.width*.35,board.y+board.height*.35);await page.mouse.down();await page.mouse.move(board.x+board.width*.55,board.y+board.height*.5,{steps:12});await page.mouse.up();
  await wait(()=>draft?.project.layers[0].image!==originalImage);
  assert.ok(await page.getByTitle('Pen',{exact:true}).count());assert.ok(await page.getByTitle('Eraser [E]',{exact:true}).count());assert.equal(await page.getByTitle('Smudge',{exact:true}).count(),0);
  assert.ok(await page.getByText('2.5',{exact:true}).count(),'Pen displays size 2.5');
  const pressureToggles=page.getByTitle(/pressure/i).and(page.locator('.kl-box-toggle'));assert.ok(await pressureToggles.count()>=3,'Pressure controls exist');
  assert.equal(await pressureToggles.evaluateAll(elements=>elements.filter(element=>element.offsetWidth>0&&element.offsetHeight>0&&element.classList.contains('kl-box-toggle--active')).length),0,'Visible pen pressure toggles start off');
  const image=fs.readFileSync(path.join(root,'vendor/klecks/src/app/img/klecks-logo.png'));
  await page.locator('input[type=file]').first().setInputFiles({name:'2099_12_31_fixture.png',mimeType:'image/png',buffer:image});
  await page.getByRole('button',{name:/As Layer/i}).click();
  await page.getByRole('button',{name:'Ok',exact:true}).click();await wait(()=>draft?.project.layers.length===2);assert.equal(await page.locator('#miu-date').inputValue(),'2099-12-31');
  const before=draft.project.layers.map(layer=>layer.image);
  await page.reload();await page.locator('#miu-startup').waitFor();await page.locator('#miu-load-last').click();await page.locator('body > .g-root:not(.top-overlay)').waitFor();await wait(()=>draft?.project.layers.length===2);
  assert.equal(await page.locator('#miu-date').inputValue(),'2099-12-31','Loading last edited retains its original date');
  assert.deepEqual(draft.project.layers.map(layer=>layer.image),before,'Layer images survive draft restore');
  await page.getByTitle('Layers',{exact:true}).click();
  await page.getByTitle('New Layer',{exact:true}).click();await wait(()=>draft?.project.layers.length===3);await page.getByText(draft.project.layers[1].name,{exact:true}).last().click();
  await page.getByTitle('Edit',{exact:true}).click();
  assert.ok(await page.getByRole('button',{name:/Crop\/Extend/}).count());assert.ok(await page.getByRole('button',{name:/^icon Transform$|^Transform$/}).count());
  await page.getByRole('button',{name:/Crop\/Extend/}).click();
  await page.locator('input[name="crop-right"]').fill('-100');
  await page.getByRole('button',{name:'Ok',exact:true}).click();
  await wait(()=>draft?.project.width===869);const transformBefore=draft.project.layers[1].image;await page.getByRole('button',{name:/^icon Transform$|^Transform$/}).click();await page.locator('input[name="transform-rotation"]').fill('15');await page.getByRole('button',{name:'Ok',exact:true}).click();await wait(()=>draft?.project.layers[1].image!==transformBefore);
  await page.locator('#miu-date').fill('2099-12-31');await page.locator('#miu-tag').fill('Custom "tag"');await page.locator('#miu-tag').press('Enter');await page.locator('#miu-notes').fill('සිංහල\n"quote"');await page.locator('#miu-links').fill('https://example.com\nhttps://example.org');
  await page.screenshot({path:path.join(root,'target/klecks-ui.png')});
  await page.locator('#miu-save').click();await wait(()=>saved);
  assert.equal(saved.entry.date,'2099-12-31');assert.deepEqual(saved.entry.tags,['Custom "tag"']);assert.equal(saved.entry.notes,'සිංහල\n"quote"');assert.equal(saved.entry.links.length,2);assert.ok(saved.image.startsWith('data:image/webp;base64,'));
  const vm=require('node:vm');assert.deepEqual(JSON.parse(JSON.stringify(vm.runInNewContext(saved.formattedSource+'; entries'))),JSON.parse(JSON.stringify(vm.runInNewContext(saved.source+'; entries'))));
  assert.ok(saved.formattedSource.includes('        path: "img/'));assert.ok(saved.formattedSource.includes('tags: ["'));
  await page.locator('#miu-saved').waitFor();assert.equal(draft,null);assert.equal(await page.locator('#miu-notes').inputValue(),'සිංහල\n"quote"');
  await page.locator('#miu-keep-editing').click();await wait(()=>draft?.project.layers.length===3);assert.equal(draft.project.width,869);assert.equal(draft.notes,'සිංහල\n"quote"');
  await page.locator('#miu-notes').fill('continued editing');await wait(()=>draft?.notes==='continued editing');
  await page.locator('#miu-save').click();await page.locator('#miu-saved').waitFor();assert.equal(saved.entry.notes,'continued editing');
  await page.locator('#miu-start-new').click();await page.locator('body > .g-root:not(.top-overlay)').waitFor();assert.equal(await page.locator('#miu-notes').inputValue(),'');
  await page.locator('#miu-notes').fill('new draft');await wait(()=>draft?.notes==='new draft');assert.equal(draft.project.width,969);assert.equal(draft.project.height,969);assert.equal(draft.project.layers.length,1);
  await page.locator('#miu-date').fill('2000-01-01');await wait(()=>draft?.date==='2000-01-01');
  await page.reload();await page.locator('#miu-startup').waitFor();await page.locator('#miu-start-fresh').click();
  const localToday=await page.evaluate(()=>{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;});
  assert.equal(await page.locator('#miu-date').inputValue(),localToday);assert.equal(await page.locator('#miu-notes').inputValue(),'');
  assert.equal(await page.locator('#miu-suggestions').count(),0);assert.equal(await page.locator('#miu-tags button').count(),0);
  await page.locator('#miu-tag').fill('Journal');await page.locator('#miu-tag').dispatchEvent('change');assert.equal(await page.locator('#miu-tags button').innerText(),'× Journal');
  assert.equal(await page.locator('#miu-tag-options option[value="Journal"]').count(),0);assert.equal(await page.title(),'Journal Editor');
  await page.setViewportSize({width:1200,height:800});await page.waitForTimeout(200);
  const resizedPanel=await page.locator('#miu-journal').boundingBox(),resizedRoot=await page.locator('body > .g-root:not(.top-overlay)').boundingBox();assert.equal(resizedPanel.x,880);assert.equal(resizedRoot.width,880);assert.equal(await page.locator('.kl-toolspace--left').isVisible(),true);
  assert.deepEqual(errors,[],'No browser runtime errors');
  console.log('Passed: pen/layers, draft startup choices and dates, crop/transform, save choices, tag selection, Journal Editor branding, zero runtime errors.');
 }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;}).finally(()=>server.close());





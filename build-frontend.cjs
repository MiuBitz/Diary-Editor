// Bundle the modified Klecks sources for Tauri. Run from any working directory.
const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process');
const root=__dirname,source=path.join(root,'vendor','klecks');
function npm(command){const result=process.platform==='win32'?cp.spawnSync('cmd.exe',['/d','/s','/c','npm '+command],{cwd:source,stdio:'inherit'}):cp.spawnSync('npm',command.split(' '),{cwd:source,stdio:'inherit'});if(result.status!==0)process.exit(result.status||1);}
if(!fs.existsSync(path.join(source,'node_modules')))npm('ci --cache ../../.npm-cache --no-audit --no-fund');
npm('run icon:build');npm('run lang:build');npm('run build:diary');
const output=path.join(source,'dist-diary'),ui=path.join(root,'ui');
fs.mkdirSync(ui,{recursive:true});
for(const name of fs.readdirSync(output)){if(fs.statSync(path.join(output,name)).isFile())fs.copyFileSync(path.join(output,name),path.join(ui,name));}
fs.copyFileSync(path.join(output,'diary.html'),path.join(ui,'index.html'));
fs.copyFileSync(path.join(source,'LICENSE'),path.join(ui,'Klecks-MIT.txt'));
console.log('Klecks diary workspace bundled into ui.');

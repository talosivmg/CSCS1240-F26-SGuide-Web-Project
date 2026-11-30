import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
const cwd=fileURLToPath(new URL('../',import.meta.url));
const rev=process.argv[2]||'HEAD';
const base='https://talosivmg.github.io/CSCS1240-F26-SGuide-Web-Project/';
const tree=execFileSync('git',['ls-tree','-r','-z',rev,'docs'],{cwd,encoding:'utf8'});
const files=tree.split('\0').filter(Boolean).map(line=>{
 const [entry,path]=line.split('\t');
 return {sha:entry.split(' ')[2],path:path.slice(5)};
}).filter(f=>!f.path.split('/').some(part=>part.startsWith('.')));
let total=0;
for(let offset=0;offset<files.length;offset+=5){
 await Promise.all(files.slice(offset,offset+5).map(async f=>{
  const response=await fetch(base+f.path,{signal:AbortSignal.timeout(30000)});
  if(!response.ok)throw Error(`${response.status}: ${f.path}`);
  const data=Buffer.from(await response.arrayBuffer());
  const sha=createHash('sha1').update(`blob ${data.length}\0`).update(data).digest('hex');
  if(sha!==f.sha)throw Error(`Deployed bytes differ from ${rev}: ${f.path}`);
  total+=data.length;
 }));
}
console.log(`PASS: ${files.length} public routes and assets match Git blobs byte-for-byte (${total} bytes).`);

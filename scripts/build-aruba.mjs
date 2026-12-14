import {cpSync,writeFileSync,readFileSync,mkdirSync,existsSync,mkdtempSync,readdirSync} from 'node:fs';
import {resolve,join} from 'node:path';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {assistants} from '../src/lib/ai/assistants.ts';
import {redirects} from '../src/content/redirects.ts';
const app=fileURLToPath(new URL('../',import.meta.url));
process.chdir(app);
const dir=mkdtempSync(resolve('build-aruba-'));
const out=join(dir,'out');
const put=(p,s)=>writeFileSync(join(dir,p),s);
const read=p=>readFileSync(join(dir,p),'utf8');
for(const folder of ['src','public','tsconfig.json','package.json','postcss.config.mjs']){
 cpSync(folder,join(dir,folder),{recursive:true,filter:f=>resolve(f)!==resolve('src/app/api')});
}
put('next.config.ts',"export default {output:'export',images:{unoptimized:true},poweredByHeader:false};\n");
for(const p of ['src/app/robots.ts','src/app/sitemap.ts','src/app/opengraph-image.tsx'])put(p,read(p)+"\nexport const dynamic='force-static';\n");
const page='src/app/[...slug]/page.tsx';
put(page,read(page).replaceAll('hosting Railway','hosting Aruba').replaceAll(' Se il modulo online è attivo, questi riferimenti di campagna accompagnano la richiesta.','').replace('La chat è facoltativa.',"La chat è facoltativa. Per limitare gli abusi, il server tiene contatori temporanei associati a un identificativo pseudonimo ricavato dall’indirizzo IP. I contatori individuali valgono per un minuto e vengono sostituiti alla prima richiesta del minuto successivo."));
const guide='src/components/explore.tsx';
put(guide,read(guide).replace('export function Guide(){',`export function Guide(){
 const [available,setAvailable]=useState(false);
 const checkUvi=()=>fetch('/api/chat.php',{cache:'no-store',signal:AbortSignal.timeout(4500)})
  .then(r=>r.ok?r.json():{ready:false}).then(d=>setAvailable(d.ready===true)).catch(()=>setAvailable(false));
 `).replace('onClick={()=>dialog.current?.showModal()}',"onClick={()=>{dialog.current?.showModal();void checkUvi()}}").replace("process.env.NEXT_PUBLIC_UVI==='on'",'available'));
const chat='src/components/uvi.tsx';
put(chat,read(chat).replace("fetch('/api/chat'","fetch('/api/chat.php'"));
const result=spawnSync(process.execPath,[resolve('node_modules/next/dist/bin/next'),'build','--webpack'],{cwd:dir,stdio:'inherit',env:{...process.env,NEXT_TELEMETRY_DISABLED:'1',NEXT_PUBLIC_SITE_URL:'https://www.univibegroup.it',SITE_INDEXABLE:'true',CONTACT_WEBHOOK_URL:'',CONTACT_WEBHOOK_TOKEN:'',PRIVACY_APPROVED:'false'}});
if(result.status!==0)process.exit(result.status||1);
mkdirSync(join(out,'api/private'),{recursive:true});
cpSync('aruba/chat.php',join(out,'api/chat.php'));
put('out/api/private/.htaccess',"Require all denied\n");
const instructions=Object.fromEntries(Object.entries(assistants).map(([k,a])=>[k,a.instructions]));
put('out/api/private/instructions.php',"<?php\nif (!defined('UNIVIBE_API')) { http_response_code(404); exit; }\nreturn json_decode(<<<'PROMPTS'\n"+JSON.stringify(instructions)+"\nPROMPTS, true, 16, JSON_THROW_ON_ERROR);\n");
const rules=[readFileSync('aruba/apache.conf','utf8')];
for(const [a,b] of redirects){
 if(!existsSync(join(out,b+'.html')))throw Error(b);
 rules.push('RewriteRule ^'+a.slice(1)+'/?$ '+b+' [R=301,L]');
}
rules.push('RewriteRule ^$ index.html [L]');
const paths=readdirSync(out,{recursive:true}).filter(p=>p.endsWith('.html')&&!['index.html','404.html','_not-found.html'].includes(p));
for(const file of paths){
 const p=file.slice(0,-5);
 if(!/^[a-z0-9/-]+$/.test(p))throw Error(p);
 rules.push('RewriteRule ^'+p+'/?$ '+file+' [L]');
}
put('out/.htaccess',rules.join('\n')+'\n');
console.log('Pagine',paths.length+1,'Redirect',redirects.length,'Output',out);

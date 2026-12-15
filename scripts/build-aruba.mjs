import {cpSync,writeFileSync,readFileSync,mkdirSync,existsSync,mkdtempSync,readdirSync} from 'node:fs';
import {resolve,join} from 'node:path';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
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
put(page,read(page).replaceAll('hosting Railway','hosting Aruba').replaceAll(' Se il modulo online è attivo, questi riferimenti di campagna accompagnano la richiesta.',''));
const result=spawnSync(process.execPath,[resolve('node_modules/next/dist/bin/next'),'build','--webpack'],{cwd:dir,stdio:'inherit',env:{...process.env,NEXT_PUBLIC_TICKET_MAIL:'aruba',NEXT_TELEMETRY_DISABLED:'1',NEXT_PUBLIC_SITE_URL:'https://www.univibegroup.it',SITE_INDEXABLE:'true',CONTACT_WEBHOOK_URL:'',CONTACT_WEBHOOK_TOKEN:'',PRIVACY_APPROVED:'false'}});
if(result.status!==0)process.exit(result.status||1);
mkdirSync(join(out,'api/private'),{recursive:true});
cpSync('aruba/ticket.php',join(out,'api/ticket.php'));
put('out/api/private/.htaccess',"Require all denied\n");
const rules=[readFileSync('aruba/apache.conf','utf8')];
for(const [a,b] of redirects){
 if(!existsSync(join(out,b+'.html')))throw Error(b);
 rules.push('RewriteRule ^'+a.slice(1)+'/?$ https://www.univibegroup.it'+b+' [R=301,L]');
}
rules.push('RewriteRule ^$ index.html [L]');
const paths=readdirSync(out,{recursive:true}).filter(p=>p.endsWith('.html')&&!['index.html','404.html','_not-found.html'].includes(p));
for(const file of paths){
 const p=file.slice(0,-5);
 if(!/^[a-z0-9/-]+$/.test(p))throw Error(p);
 rules.push('RewriteRule ^'+p+'/?$ '+file+' [L]');
}
rules.push('', 'RewriteCond %{REQUEST_FILENAME} -d', 'RewriteRule ^.+$ - [F,L]');
put('out/.htaccess',rules.join('\n')+'\n');
console.log('Pagine',paths.length+1,'Redirect',redirects.length,'Output',out);

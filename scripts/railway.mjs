import {cpSync,existsSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
const root='.next/standalone';
const target='https://www.univibegroup.it';
const official=process.env.RAILWAY_SERVICE_ID==='d4d6d0ff-da59-4728-a595-ce9169f3ed83'
 && process.env.RAILWAY_ENVIRONMENT_ID==='4ebd4b58-a1cb-4583-9088-b52dc3a78ba6';
const publish=official||process.env.SITE_INDEXABLE==='true';
Object.assign(process.env,{
 NEXT_TELEMETRY_DISABLED:'1',NEXT_PUBLIC_UVI:publish?'on':'off',
 SITE_INDEXABLE:String(publish),
 NEXT_PUBLIC_SITE_URL:publish?target:(process.env.NEXT_PUBLIC_SITE_URL||'http://localhost:3000')
});
if(process.argv[2]==='build'){
 const build=spawnSync(process.execPath,['node_modules/next/dist/bin/next','build','--webpack'],{stdio:'inherit'});
 if(build.status!==0)process.exit(build.status||1);
 cpSync('public',root+'/public',{recursive:true});
 cpSync('.next/static',root+'/.next/static',{recursive:true});
}else if(process.argv[2]==='start'){
 if(!existsSync(root+'/server.js'))throw Error('Missing standalone bundle');
 process.env.HOSTNAME='0.0.0.0';
 process.env.PORT=process.env.PORT||'8080';
 await import('../.next/standalone/server.js');
}else throw Error('Use build or start');

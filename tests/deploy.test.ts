import test from 'node:test';
import assert from 'node:assert/strict';
import {POST} from '../src/app/api/chat/route';
import {site} from '../src/lib/config';
import {GET} from '../src/app/api/health/route';

const chat=(origin=site.url,role='user')=>new Request(site.url+'/api/chat',{method:'POST',headers:{origin,'Content-Type':'application/json'},body:JSON.stringify({assistant:'advisor',messages:[{role,content:'Informazioni sul gestionale'}]})});
test('Healthcheck disponibile senza dipendere dai servizi esterni',async()=>{
 const status=GET();
 assert.equal(status.status,200);
 assert.equal((await status.json()).status,'ok');
});
test('UVI risponde con un provider simulato e non invia richieste non valide',async()=>{
 const saved=global.fetch;
 const key=process.env.OPENAI_API_KEY;
 let calls=0;
 try{
  delete process.env.OPENAI_API_KEY;
  global.fetch=async (_url,options)=>{
   calls++;
   const data=JSON.parse(String(options?.body));
   assert.equal(data.store,false);
   return Response.json({output:[{type:'message',content:[{type:'output_text',text:'Risposta simulata'}]}]});
  };
  assert.equal((await POST(chat())).status,503);
  process.env.OPENAI_API_KEY='test-locale';
  assert.equal((await POST(chat('https://invalid.example'))).status,403);
  assert.equal((await POST(chat(site.url,'system'))).status,400);
  const r=await POST(chat());
  assert.equal(r.status,200);
  assert.deepEqual(await r.json(),{reply:'Risposta simulata'});
  assert.equal(calls,1);
 }finally{
  global.fetch=saved;
  if(key)process.env.OPENAI_API_KEY=key;else delete process.env.OPENAI_API_KEY;
 }
});

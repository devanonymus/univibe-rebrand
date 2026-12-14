import {assistants,isAssistantId} from '@/lib/ai/assistants';
import {site} from '@/lib/config';
export const runtime='nodejs';
const reply=(status:number,text:string)=>Response.json(status===200?{reply:text}:{error:text},{status,headers:{'Cache-Control':'no-store'}});
let count=0,start=0,pending=0;
export async function POST(req:Request){
 if(req.headers.get('origin')!==site.url)return reply(403,'Origine non valida.');
 if(!process.env.OPENAI_API_KEY)return reply(503,'UVI non è disponibile. Puoi contattare direttamente il team.');
 if(!req.headers.get('content-type')?.startsWith('application/json'))return reply(415,'Richiesta non valida.');
 const reader=req.body?.getReader();
 if(!reader)return reply(400,'Messaggio mancante.');
 let body,bytes=0;
 try{
  const chunks:Uint8Array[]=[];
  while(true){
   const {done,value}=await reader.read();
   if(done)break;
   bytes+=value.length;
   if(bytes>48000){await reader.cancel();return reply(413,'Messaggio troppo lungo.')}
   chunks.push(value);
  }
  body=JSON.parse(Buffer.concat(chunks).toString('utf8'));
 }catch{return reply(400,'Richiesta non valida.')}
 const assistant=body?.assistant;
 if(!isAssistantId(assistant)||!Array.isArray(body?.messages))return reply(400,'Conversazione non valida.');
 const input=[];
 for(const m of body.messages.slice(-14)){
  if((m?.role!=='user'&&m?.role!=='assistant')||typeof m.content!=='string'||!m.content.trim()||m.content.length>1800)return reply(400,'Messaggio non valido.');
  input.push({role:m.role,content:m.content.trim()});
 }
 if(input.at(-1)?.role!=='user')return reply(400,'Inserisci una domanda.');
 if(Date.now()-start>60000){start=Date.now();count=0}
 if(count>=18||pending>=4)return reply(429,'UVI è occupata. Riprova tra un minuto.');
 count++;pending++;
 try{
  const response=await fetch('https://api.openai.com/v1/responses',{method:'POST',headers:{Authorization:'Bearer '+process.env.OPENAI_API_KEY,'Content-Type':'application/json'},body:JSON.stringify({
    model:process.env.OPENAI_CHAT_MODEL||'gpt-5-mini',instructions:assistants[assistant].instructions,input,
    reasoning:{effort:'low'},text:{verbosity:'low'},max_output_tokens:800,store:false
  }),signal:AbortSignal.timeout(30000)});
  if(response.ok){
   const data=await response.json();
   const texts:string[]=[];
   for(const item of data.output||[])if(item.type==='message')for(const part of item.content||[])if(part.type==='output_text'&&typeof part.text==='string')texts.push(part.text);
   const answer=texts.join(' ').trim();
   if(answer)return reply(200,answer.slice(0,1800));
  }
 }catch{}finally{pending--}
 return reply(502,'UVI non è disponibile in questo momento. Riprova o contatta il team.');
}

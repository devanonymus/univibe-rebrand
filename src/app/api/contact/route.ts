import {createHash,randomUUID} from 'node:crypto';
import {validateLead} from '@/lib/contact';
import {contactReady} from '@/lib/config';
export const runtime='nodejs';
const limits=new Map<string,{count:number;reset:number}>();
function response(message:string,status:number){return Response.json({message},{status,headers:{'Cache-Control':'no-store'}})}
export async function POST(request:Request){
 const origin=request.headers.get('origin');const expected=process.env.NEXT_PUBLIC_SITE_URL||'http://localhost:3000';
 if(origin!==new URL(expected).origin)return response('Origine della richiesta non valida.',403);
 if(!request.headers.get('content-type')?.startsWith('application/json'))return response('Formato non supportato.',415);
 if(Number(request.headers.get('content-length')||0)>16000)return response('Richiesta troppo grande.',413);
 const now=Date.now();for(const [key,value]of limits)if(value.reset<now)limits.delete(key);
 // Trust forwarded IP ONLY behind a reverse proxy configured to overwrite it.
 const ip=process.env.TRUST_PROXY==='true'?(request.headers.get('x-forwarded-for')?.split(',')[0].trim()||'unknown'):'local';
 const key=createHash('sha256').update(ip).digest('hex');const bucket=limits.get(key)||{count:0,reset:now+600000};
 if(bucket.count>=5)return response('Troppe richieste. Riprova tra qualche minuto.',429);bucket.count++;limits.set(key,bucket);
 let input:unknown;try{const reader=request.body?.getReader();if(!reader)return response('Richiesta vuota.',400);let length=0;const chunks:Uint8Array[]=[];while(true){const {done,value}=await reader.read();if(done)break;length+=value.length;if(length>16000){await reader.cancel();return response('Richiesta troppo grande.',413)}chunks.push(value)}input=JSON.parse(Buffer.concat(chunks).toString('utf8'))}catch{return response('Richiesta non valida.',400)}
 const result=validateLead(input);if(!result.ok)return response('Controlla i campi obbligatori.',422);
 if(result.lead.website||now-result.lead.startedAt<2000||now-result.lead.startedAt>86400000)return response('Controllo antispam non superato. Ricarica la pagina.',422);
 if(!contactReady())return response('Il modulo online non è attivo. Scrivi a info@univibegroup.it.',503);
 const endpoint=process.env.CONTACT_WEBHOOK_URL!;try{if(new URL(endpoint).protocol!=='https:')return response('Servizio temporaneamente non disponibile.',503)}catch{return response('Servizio temporaneamente non disponibile.',503)}
 const {website,startedAt,...lead}=result.lead;void website;void startedAt;
 try{const delivery=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json',Authorization:`Bearer ${process.env.CONTACT_WEBHOOK_TOKEN}`,'Idempotency-Key':randomUUID()},body:JSON.stringify({event:'website.lead.created',version:1,lead,receivedAt:new Date().toISOString()}),signal:AbortSignal.timeout(10000),redirect:'error'});if(!delivery.ok)return response('La richiesta non è stata consegnata. Scrivici via email.',502);return response('Richiesta ricevuta.',200)}catch{return response('Consegna non confermata. Contattaci via email prima di riprovare.',502)}
}

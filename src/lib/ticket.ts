import {site} from './config';

export const topics=['Assistenza tecnica','Software e gestionali','Server, reti e hardware','Siti web e marketing','Bandi e incentivi','Altre richieste'] as const;
export type Ticket={id:string;topic:string;name:string;email:string;message:string;website:string};
export function reference(){
 const bytes=crypto.getRandomValues(new Uint8Array(6));
 return 'UV-'+Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('').toUpperCase();
}
export function draft(t:Ticket,whatsapp:boolean){
 const title='['+t.id+'] '+t.topic;
 const body=['Nome: '+t.name.trim(),...(!whatsapp?['Email: '+t.email.trim()]:[]),'',t.message.trim()].join('\r\n');
 return whatsapp?site.whatsapp+'?text='+encodeURIComponent(title+'\r\n'+body):
 'mailto:'+site.email+'?subject='+encodeURIComponent(title)+'&body='+encodeURIComponent(body);
}
export function emailValid(value:string){
 return /^[a-zA-Z0-9._+%-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(value.trim())&&!value.includes('..');
}

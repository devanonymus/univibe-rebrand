import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {reference,draft,topics,emailValid} from '../src/lib/ticket';
const data={id:reference(),name:'Giulia D’Amico',email:'giulia+demo@example.com',message:'Il servizio & la rete #2 non rispondono. È urgente?',topic:topics[2],website:''};
test('Riferimenti ticket e argomenti sono compatibili con il servizio Aruba',()=>{
 const source=readFileSync('aruba/ticket.php','utf8');
 assert.match(data.id,/^UV-[0-9A-F]{12}$/);
 assert.notEqual(reference(),data.id);
 for(const topic of topics)assert.ok(source.includes("'"+topic+"'"));
});
test('WhatsApp riceve solo i dati scelti e conserva gli accenti e il codice',()=>{
 const url=new URL(draft(data,true));
 assert.equal(url.origin+url.pathname,'https://wa.me/393509052874');
 const text=url.searchParams.get('text')!;
 assert.ok(!text.includes(data.email));
 for(const field of [data.message,data.id,data.name,data.topic])assert.ok(text.includes(field));
});
test('La bozza di posta mantiene il codice e il recapito per la risposta',()=>{
 const url=new URL(draft(data,false));
 assert.equal(url.pathname,'info@univibegroup.it');
 assert.equal(url.searchParams.get('subject'),'['+data.id+'] '+data.topic);
 assert.ok(url.searchParams.get('body')!.includes(data.email));
 assert.ok(emailValid(data.email));
 assert.ok(!emailValid('info@example.com\r\nBcc: other@example.com'));
});

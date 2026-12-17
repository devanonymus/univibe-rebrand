import test from 'node:test';
import assert from 'node:assert/strict';
import {initialRequest} from '../src/lib/initial-request';
import {softwarePromo,promoHref,promoLabel,eligiblePage,promoMessage,softwareKinds} from '../src/lib/promotion';
import {validateLead,emailDraft} from '../src/lib/contact';

const selection=initialRequest(new URL(promoHref,'https://example.test').search);
const contact={...selection,name:'Utente test',email:'utente@example.test',message:'Vorrei un preventivo per un gestionale.',privacy:true};

test('Il popup lascia liberi il modulo e le informative',()=>{
 for (const page of ['/','/prodotti/serravia','/soluzioni/digital-engineering']) assert.ok(eligiblePage(page));
 for (const page of ['/contatti','/note-legali','/privacy-policy','/cookie-policy/']) assert.equal(eligiblePage(page),false);
});

test('Il preventivo software mantiene lo sconto nella richiesta e nella bozza',()=>{
 assert.deepEqual(selection,{type:'Richiesta commerciale',interest:'Sviluppo software e applicazioni',promotion:'software-30'});
 const result=validateLead(contact);
 assert.ok(result.ok);
 assert.equal(result.lead.promotion,softwarePromo.id);
 const params=new URL(emailDraft(result.lead)).searchParams;
 for(const field of ['subject','body']) assert.ok(params.get(field)?.includes(promoLabel));
 assert.match(promoLabel,/30%/);
});

test('Richieste ordinarie, altre attività e codici sconosciuti non ereditano lo sconto',()=>{
 assert.equal(initialRequest('?promo=altro').promotion,undefined);
 for (const change of [{interest:'Marketing e comunicazione'},{type:'Consulenza'},{promotion:'altro'},{promotion:undefined}]){
  const result=validateLead({...contact,...change});
  assert.ok(result.ok);
  assert.equal(result.lead.promotion,undefined);
  assert.doesNotMatch(decodeURIComponent(emailDraft(result.lead)),/Sconto|Promozione/);
 }
});

test('Le quattro opzioni preparano una frase modificabile solo per la promozione valida',()=>{
 assert.equal(softwareKinds.length,4);
 for(const option of softwareKinds){
  const search=new URL(promoHref+'&software='+option.id,'https://example.test').search;
  const message=promoMessage(search);
  assert.ok(message.includes(option.description));
  const result=validateLead({...contact,message});
  assert.ok(result.ok);
  assert.ok(new URL(emailDraft(result.lead)).searchParams.get('body')?.includes(option.description));
 }
 assert.equal(promoMessage('?promo=software-30&software=non-previsto'),'');
 assert.equal(promoMessage('?software=crm'),'');
 assert.equal(promoMessage('?promo=software-30'),'');
});

import test from 'node:test';
import assert from 'node:assert/strict';
import {validateLead,emailDraft} from '../src/lib/contact';
const valid={name:'Test Tecnico',email:'test@example.com',company:'Test',type:'Consulenza',interest:'Digital Engineering',message:'Vorrei organizzare i processi della mia attività.',privacy:true,website:'',startedAt:Date.now()-4000,utm:{utm_source:'test'}};
test('accepts a qualified lead and limits attribution to known fields',()=>{const r=validateLead({...valid,utm:{utm_source:'test',secret:'must not pass'}});assert.ok(r.ok);assert.deepEqual(r.lead.utm,{utm_source:'test'})});
test('rejects invalid email, missing privacy and very short description',()=>{const r=validateLead({...valid,email:'invalid',privacy:false,message:'ciao'});assert.ok(!r.ok);assert.ok(r.errors.email&&r.errors.message&&r.errors.privacy)});
test('rejects arrays and null input',()=>{assert.equal(validateLead(null).ok,false);assert.equal(validateLead([]).ok,false)});
test('rejects oversized message instead of silently truncating',()=>{assert.equal(validateLead({...valid,message:'x'.repeat(3001)}).ok,false)});
test('mailto encodes content and has no injected recipients',()=>{const r=validateLead({...valid,message:'Test di composizione: &bcc=attacker@example.com'});assert.ok(r.ok);const uri=emailDraft(r.lead);assert.ok(uri.startsWith('mailto:info@univibegroup.it?'));assert.ok(!uri.includes('&bcc='));assert.ok(!uri.includes('utm_source'))});

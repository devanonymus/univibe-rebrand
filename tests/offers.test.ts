import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {serviceExamples,showcase} from '../src/content/offers';
import {pages,divisions,portfolio,searchItems} from '../src/content/site';
import {initialRequest} from '../src/lib/initial-request';

test('approved transparent company logo is preserved byte for byte',()=>{
 assert.equal(createHash('sha256').update(readFileSync('public/images/univibe.webp')).digest('hex'),'49b76c2a6a66d2c967f6eb1e52d44ae742f54910db5bff0ee5702f584664ad13');
});
test('all service routes include a three-step scenario and prefilled inquiry',()=>{
 for(const page of pages.filter(p=>p.kind==='service')){
  assert.equal(serviceExamples[page.slug].steps.length,3);
  assert.deepEqual(initialRequest('?interesse='+encodeURIComponent(page.title)),{type:'Consulenza',interest:page.title});
 }
});
test('product routes prefill the right category and use local images',()=>{
 for(const page of pages.filter(p=>p.kind==='product'||p.slug==='ventures/dimora')){
  const {art}=showcase[page.slug];
  if(art)assert.ok(existsSync('public/images/'+(art==='nfc'?'univibe':art)+'.webp'));
  assert.deepEqual(initialRequest('?interesse='+encodeURIComponent(page.title)),{type:'Informazioni prodotto',interest:page.title});
 }
});
test('collaboration intent wins and unknown interests stay blank',()=>{
 assert.deepEqual(initialRequest('?tipo=collaborazione&interesse=unknown'),{type:'Collaborazione',interest:''});
 assert.equal(initialRequest('?tipo=commerciale').type,'Richiesta commerciale');
 assert.equal(initialRequest('?tipo=nonvalido').type,'Consulenza');
});

test('the seven service areas list all 58 activities on the dedicated pages',()=>{
 assert.deepEqual(divisions.map(d=>d.items.length),[8,8,10,8,9,8,7]);
 for(const d of divisions){
  const page=pages.find(p=>p.slug==='soluzioni/'+d.slug);
  assert.deepEqual(page?.sections.flatMap(s=>s.items||[]),d.items);
  const entry=searchItems.find(p=>p.slug===page?.slug);
  for(const item of d.items)assert.ok(entry?.keywords.includes(item));
 }
});
test('four featured solutions have dedicated product pages and captions',()=>{
 assert.deepEqual(portfolio.map(p=>p.title),['Serravia','Salon Pro','Progetto Dimora','Soluzioni NFC']);
 for(const p of portfolio){
  assert.equal(pages.find(page=>page.slug===p.slug)?.kind,'product');
  assert.equal(showcase[p.slug].lead,p.description);
 }
});
test('old contact links still map to the right catalogue entry',()=>{
 assert.deepEqual(initialRequest('?interesse=Dimora'),{interest:'Progetto Dimora',type:'Informazioni prodotto'});
 assert.equal(initialRequest('?interesse=Digital+Engineering').interest,divisions[0].title);
 assert.equal(initialRequest('?interesse=Growth+%26+Strategy').interest,divisions[5].title);
});

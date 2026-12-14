import test from 'node:test';
import assert from 'node:assert/strict';
import {grants,grantPages,grantsTitle} from '../src/content/bandi';
import {expertise,clusters} from '../src/content/competencies';
import {findPage,searchItems} from '../src/content/site';
import {initialRequest} from '../src/lib/initial-request';

test('La guida elenca le 17 misure con fonte ufficiale e servizio correlato',()=>{
 assert.equal(grants.length,17);
 assert.equal(new Set(grants.map(g=>g.slug)).size,grants.length);
 for(const g of grants){
  assert.equal(new URL(g.source).protocol,'https:');
  assert.ok(g.agency && g.state && g.note && g.project);
  assert.equal(findPage('bandi/'+g.slug)?.title,g.name);
  assert.ok(findPage('soluzioni/'+g.service));
 }
});
test('Le nuove aree e i bandi sono ricercabili e preselezionati nel modulo',()=>{
 assert.equal(expertise.length,11);
 assert.deepEqual(clusters.flatMap(c=>c.items),expertise);
 for(const p of [...grantPages,...expertise,{title:grantsTitle,slug:'bandi'}]){
  assert.ok(searchItems.some(i=>i.slug===p.slug));
  const result=initialRequest('?interesse='+encodeURIComponent(p.title));
  assert.equal(result.interest,p.title);
  assert.equal(result.type,'Consulenza');
 }
});

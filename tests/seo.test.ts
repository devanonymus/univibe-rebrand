import test from 'node:test';
import assert from 'node:assert/strict';
import {pages,topPages} from '../src/content/site';
import {home,hiddenRoutes,seoMetadata,absolute} from '../src/lib/seo';
import {campaignTags,campaigns} from '../src/lib/campaign';
import sitemap from '../src/app/sitemap';
import {advice} from '../src/content/buying';
const all=[home,...pages,...topPages];
test('Ogni pagina ha titolo, descrizione e URL canonico distinti',()=>{
 const meta=all.map(seoMetadata);
 assert.equal(new Set(meta.map(m=>JSON.stringify(m.title))).size,all.length);
 assert.equal(new Set(meta.map(m=>m.description)).size,all.length);
 assert.equal(new Set(meta.map(m=>m.alternates?.canonical)).size,all.length);
});
test('La sitemap esclude ricerca interna e informative provvisorie',()=>{
 const expected=all.filter(p=>!hiddenRoutes.has(p.slug)).map(p=>absolute(p.slug));
 assert.deepEqual(sitemap().map(p=>p.url),expected);
});
test('Tutti i servizi portano a contenuti correlati raggiungibili',()=>{
 for(const item of pages.filter(p=>p.kind==='service')){
  const link=advice[item.slug][2];
  assert.ok(link!==item.slug&&all.find(p=>p.slug===link));
 }
});
test('La campagna conserva solo i quattro riferimenti consentiti',()=>{
 for(const id of campaigns){
  const tags=campaignTags('?utm_source=google&utm_medium=cpc&utm_campaign=univibe_search_it&utm_content='+id+'&utm_term=privato&gclid=segreto');
  assert.equal(tags.utm_content,id);
  assert.deepEqual(Object.keys(tags),['utm_source','utm_medium','utm_campaign','utm_content']);
 }
 assert.deepEqual(campaignTags('?utm_source=google&utm_medium=cpc&utm_campaign=univibe_search_it&utm_content=privato'),{});
});

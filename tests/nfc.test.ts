import test from 'node:test';
import assert from 'node:assert/strict';
import {offers,whatsappNfc} from '../src/lib/nfc';
import {eligiblePage} from '../src/lib/promotion';
import {seoMetadata} from '../src/lib/seo';
import {findPage} from '../src/content/site';

test('Richieste NFC con destinazione e prezzi IVA inclusa',()=>{
 assert.deepEqual(offers.map(o=>[o.count,o.price]),[[1,'19,90 €'],[3,'44,90 €'],[5,'64,90 €']]);
 for(const pack of [undefined,...offers]){
   const url=new URL(whatsappNfc(pack));
   assert.equal(url.origin+url.pathname,'https://wa.me/393509052874');
   const text=url.searchParams.get('text')!;
   if(pack)assert.ok(text.includes(pack.count+' '+(pack.count===1?'targhetta':'targhette')+' NFC per recensioni Google a '+pack.price+' IVA inclusa'));
   else assert.equal(text,'Ciao, vorrei acquistare le targhette NFC per recensioni Google. La mia attività si trova a…');
 }
});
test('NFC conserva URL, anteprima locale e nessuna promozione software',()=>{
 const path='prodotti/soluzioni-nfc';
 const meta=seoMetadata(findPage(path)!);
 assert.equal(new URL(String(meta.alternates?.canonical)).pathname,'/'+path);
 assert.match(String(meta.openGraph?.title),/Targhette NFC.*Taranto/);
 assert.match(JSON.stringify(meta.twitter),/nfc-taranto.png/);
 assert.equal(eligiblePage('/'+path),false);
 assert.equal(eligiblePage('/'+path+'/'),false);
 assert.ok(eligiblePage('/'));
});

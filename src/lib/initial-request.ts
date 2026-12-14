import {grantsTitle} from '../content/bandi';
import {softwarePromo} from './promotion';
import {pages} from '../content/site';

export function initialRequest(search:string){
 const query=new URLSearchParams(search);
 if(softwarePromo.active&&query.get('promo')===softwarePromo.id){
   return {type:softwarePromo.type,interest:softwarePromo.interest,promotion:softwarePromo.id};
 }
 const type=query.get('tipo');
 const previous:Record<string,string>={
  'Digital Engineering':'soluzioni/digital-engineering','Growth & Strategy':'soluzioni/growth-strategy',
  'AI & Automation':'soluzioni/ai-automation','IT & Infrastructure':'soluzioni/it-infrastructure',
  'Privacy & Governance':'soluzioni/privacy-governance','Dimora':'ventures/dimora',
  'SEO, SEM e visibilità.':'soluzioni/seo-sem'
 };
 const interest=query.get('interesse')||'';
 const page=pages.find(p=>p.title===interest||p.slug===previous[interest]);
 return {
   interest:interest===grantsTitle?grantsTitle:page?.title||'',
   type:type==='collaborazione'?'Collaborazione':
        type==='commerciale'?'Richiesta commerciale':
        type==='prodotto'||page?.kind==='product'||page?.slug==='ventures/dimora'?'Informazioni prodotto':'Consulenza'
 };
}

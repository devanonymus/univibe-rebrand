import {grants} from '@/content/bandi';
import {expertise} from '@/content/competencies';
import {site} from '@/lib/config';
import {absolute,home,seoMetadata,type Entry} from '@/lib/seo';
import {divisions,portfolio} from '@/content/catalog';
type Crumb={label:string;href?:string};
export function StructuredData({page=home,trail=[]}:{page?:Entry;trail?:Crumb[]}){
 const root=absolute(''),url=absolute(page.slug);
 const org={'@id':root+'#organization'},web={'@id':root+'#website'};
 const id={'@id':url+'#page'},entity={'@id':url+'#main'},crumb={'@id':url+'#breadcrumb'};
 const desc=seoMetadata(page).description;
 const graph:Record<string,unknown>[]=[
  {...org,'@type':'Organization',name:site.name,legalName:site.legalName,url:root,logo:absolute('images/univibe.webp'),email:site.email,telephone:site.phoneHref.slice(4),
   location:{'@type':'Place',name:'Taranto, Puglia',address:{'@type':'PostalAddress',addressLocality:'Taranto',addressRegion:'Puglia',addressCountry:'IT'}}},
  {...web,'@type':'WebSite',url:root,name:site.name,publisher:org,inLanguage:'it-IT'}
 ];
 const type=page.slug==='azienda'?'AboutPage':page.slug==='contatti'?'ContactPage':
   ['bandi','prodotti','soluzioni','settori','insights','ventures'].includes(page.slug)?'CollectionPage':'WebPage';
 const item:Record<string,unknown>={...id,'@type':type,url,name:page.title,description:desc,inLanguage:'it-IT',isPartOf:web,publisher:org};
 graph.push(item);
 if(trail.length){
   item.breadcrumb=crumb;
   graph.push({...crumb,'@type':'BreadcrumbList',itemListElement:[{label:'Home',href:'/'},...trail].map((c,i)=>({
    '@type':'ListItem',position:i+1,name:c.label,item:c.href?new URL(c.href,root).href:url}))});
 }
 const base={...entity,url,name:page.title,description:desc,mainEntityOfPage:id};
 if(page.kind==='service'){
   graph.push({...base,'@type':'Service',serviceType:page.title,provider:org});
   item.mainEntity=entity;
 }else if(page.kind==='article'){
   graph.push({...base,'@type':'Article',headline:page.title,datePublished:page.date,inLanguage:'it-IT',author:org,publisher:org});
   item.mainEntity=entity;
 }else if(['prodotti/salon-pro','prodotti/serravia'].includes(page.slug)){
   graph.push({...base,'@type':'SoftwareApplication',applicationCategory:'BusinessApplication',creator:org});
   item.mainEntity=entity;
 }else if(['bandi','prodotti','soluzioni'].includes(page.slug)){
   const list=page.slug==='prodotti'?portfolio:page.slug==='bandi'?grants.map(g=>({title:g.name,slug:'bandi/'+g.slug})):[...divisions.map(d=>({...d,slug:'soluzioni/'+d.slug})),...expertise];
   graph.push({...entity,'@type':'ItemList',itemListElement:list.map((d,i)=>({'@type':'ListItem',position:i+1,name:d.title,url:absolute(d.slug)}))});
   item.mainEntity=entity;
 }else if(!page.slug||page.slug==='azienda')item.about=org;
 return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org','@graph':graph}).replace(/</g,'\\u003c')}}/>;
}

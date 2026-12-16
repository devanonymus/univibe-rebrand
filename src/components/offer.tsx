import {Story,Photo,storyFor} from '@/components/story';
import {ExpertiseLinks} from './funding';
import {advice} from '@/content/buying';
import {softwarePromo,promoHref} from '@/lib/promotion';
import Image from 'next/image';
import {Plus, ArrowUpRight} from 'lucide-react';
import Link from 'next/link';
import {Action,Breadcrumbs,Eyebrow} from './ui';
import {type ContentPage,portfolio} from '@/content/site';
import {serviceExamples,showcase} from '@/content/offers';

export function ProductArt({name}:{name:string}){
 if(name==='nfc')return <div className="product-art art-nfc" aria-hidden="true">
   <div className="nfc-card"><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 11Q8 16 5 21M10 8Q15 16 10 24M15 5Q22 16 15 27M20 2Q29 16 20 30"/></svg><Image src="/images/univibe.webp" width={2048} height={682} unoptimized alt=""/></div>
 </div>;
 const dimora=name==='dimora';
 return <div className={`product-art art-${name}`} aria-hidden="true">
   <Image src={`/images/${name}.webp`} alt="" width={dimora?2000:1080} height={dimora?530:1080} unoptimized/>
 </div>
}

export function ProductHighlights(){
 return <div className="portfolio-grid">
   {portfolio.map(({slug,art,title,description,category})=>
     <Link href={'/'+slug} key={slug} className={`highlight-panel theme-${art}`}>
       <ProductArt name={art}/>
       <div><span className="product-category">{category}</span><h3>{title}<ArrowUpRight aria-hidden="true"/></h3>
       <p>{description}</p></div>
     </Link>
   )}
 </div>
}

export function Offer({page,crumb}:{page:ContentPage;crumb:{label:string;href?:string}[]}){
 const service=serviceExamples[page.slug],product=showcase[page.slug];
 const promoted=softwarePromo.active&&page.slug==='soluzioni/'+softwarePromo.service;
 const contact=promoted?promoHref:`/contatti?interesse=${encodeURIComponent(page.title)}${product?'&tipo=prodotto':''}`;
 const action=promoted?`Richiedi il ${softwarePromo.percent}% di sconto`:product?.action||'Richiedi una consulenza';
 const list=page.sections.flatMap(s=>s.items||[]);
 const last=page.sections[page.sections.length-1];
 const links:Record<string,[string,string]>={
  'soluzioni/digital-engineering':['/soluzioni/ai-automation','Scopri le automazioni con AI'],
  'soluzioni/siti-web-e-commerce':['/soluzioni/seo-sem','Approfondisci SEO e SEM'],
  'soluzioni/marketing-comunicazione':['/soluzioni/growth-strategy','Scopri la consulenza strategica'],
  'soluzioni/it-infrastructure':['/soluzioni/it-consulting','Scopri la consulenza IT'],
  'soluzioni/growth-strategy':['/prodotti/serravia','Scopri Serravia'],
  'soluzioni/formazione-professionale':['/settori/formazione','Esplora il settore formazione'],
  'soluzioni/privacy-governance':['/soluzioni/formazione-professionale','Formazione per il personale']
 };
 const secondary=links[page.slug];
 const info=advice[page.slug];
 const detail=storyFor(page.slug)?.detail;
 return <>
  <section className={`offer-head theme-${product?.art||'base'}`}>
    <div className="container">
     <Breadcrumbs items={crumb}/>
     <div className="offer-grid">
      <div>
       <Eyebrow>{product?page.eyebrow:"Servizi Univibe"}</Eyebrow>
       <h1>{page.slug==='soluzioni/digital-engineering'?'Sviluppo software su misura e app':page.slug==='soluzioni/it-consulting'?'Consulenza IT per le imprese':page.title}</h1>
       <p className="offer-lead">{(service||product).lead}</p>
       {page.status&&<p className="offer-status">{page.status}</p>}
       <div className="offer-actions">
        {page.external&&<Action href={page.external} variant="light">Visita il sito di {page.title}</Action>}
        <Action href={contact} variant={page.external?'text':product?.art&&product.art!=='dimora'?'light':'primary'}>{action}</Action>
       </div>
      </div>
      {service?<Photo {...storyFor(page.slug)} eager/>:product.art?<ProductArt name={product.art}/>:<Image src="/images/architecture.avif" width={870} height={580} alt="" className="plan-art" unoptimized/>}
     </div>
    </div>
  </section>
  <Story slug={page.slug}>{service&&<section className="example">
        <Eyebrow>Esempio di progetto</Eyebrow>
        <h2>{service.headline}</h2><p className="case-context">{service.example}</p>
        {service.steps.map(([title,text],i)=><details key={title} name="progetto" open={i===0}>
          <summary><span>0{i+1}</span>{title}<Plus size={18} aria-hidden="true"/></summary><p>{text}</p>
        </details>)}
      </section>}</Story>
  <section className="offer-body container">
   <div><Eyebrow>{product?'Il progetto':'Il nostro intervento'}</Eyebrow>
    <h2>{page.sections[0].title}</h2><p>{page.sections[0].text}</p>
    {secondary&&<Action href={secondary[0]} variant="text">{secondary[1]}</Action>}
   </div>
   <div>
    {list.length>0&&<>{detail?<><h3>{detail[0]}</h3><p>{detail[1]}</p></>:<h3>Servizi disponibili</h3>}
    <ul className="service-items">{list.map(item=><li key={item}><span aria-hidden="true"><ArrowUpRight size={17} className="inline"/></span>{item}</li>)}</ul></>}
    <h3 className="delivery-note">{last.title}</h3><p>{last.text}</p>
   </div>
  </section>
  {page.slug==='soluzioni/it-infrastructure'&&<ExpertiseLinks onlyIT/>}
  {info&&<section className="buying-help"><div className="container"><h2>{info[0]}</h2><div><p>{info[1]}</p><Action href={"/"+info[2]} variant="text">{info[3]}</Action></div></div></section>}
  <section className="contact-band" id="contatti"><div className="container">
   <Eyebrow>{page.title}</Eyebrow>
   <div className="contact-band-row"><h2>{product?.question||'Parliamo del tuo progetto.'}</h2>
   <Action href={contact} variant="light">{action}</Action></div></div></section>
 </>
}

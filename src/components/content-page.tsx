import {NfcPage} from './nfc-page';
import {Story} from '@/components/story';
import {Offer} from './offer';
import {showcase,serviceExamples} from '@/content/offers';
import Link from 'next/link';
import {ArrowUpRight} from 'lucide-react';
import {Action,Breadcrumbs,ContactBand,Eyebrow} from './ui';
import {ShareArticle} from './explore';
import {ContentPage,findPage,topPages} from '@/content/site';
import {StructuredData} from './structured-data';
export function ContentPageView({page}:{page:ContentPage}){
 if(page.slug==='prodotti/soluzioni-nfc') return <NfcPage/>;
 const article=page.kind==='article';const parent=page.slug==='ventures/dimora'?'prodotti':page.slug.includes('/')?page.slug.split('/')[0]:null;
 const shortLabel:Record<string,string>={azienda:'Chi siamo',metodo:'Il nostro metodo',partnership:'Collaborazioni',carriere:'Carriere',consulenza:'Consulenza',progetti:'Progetti'};
 const crumb=[...(parent?[{label:topPages.find(p=>p.slug===parent)?.title||shortLabel[parent]||'Innovazione',href:`/${parent}`}]:[]),{label:shortLabel[page.slug]||page.title}];
 return <>{(serviceExamples[page.slug]||showcase[page.slug])?<Offer page={page} crumb={crumb}/>:<><section className={`page-hero ${page.kind==='product'?'product-page-hero':''} ${page.accent||''}`}><div className="container"><Breadcrumbs items={crumb}/><Eyebrow>{page.eyebrow}</Eyebrow><h1>{page.title}</h1><p className="page-description">{page.description}</p>{page.status&&<span className="status">{page.status}</span>}{article?<p className="article-meta">Redazione Univibe · {new Date(page.date+'T12:00:00Z').toLocaleDateString('it-IT',{dateStyle:'long',timeZone:'UTC'})} · {Math.max(2,Math.ceil(page.sections.map(s=>s.text).join(' ').split(' ').length/180))} min di lettura</p>:<Action href={['carriere','partnership'].includes(page.slug)?'/contatti?tipo=collaborazione':`/contatti?interesse=${encodeURIComponent(page.title)}`} variant="text">{page.slug==='carriere'?'Invia una candidatura':page.slug==='partnership'?'Presenta la tua idea':page.kind==='sector'?'Richiedi una consulenza':'Contatta Univibe'}</Action>}</div></section><Story slug={page.slug}/><div className="container article-layout"><aside className="contents-nav"><span className="eyebrow">In questa pagina</span>{page.sections.map((s,i)=><a key={s.title} href={`#sezione-${i}`}>{s.title}</a>)}</aside><div className="content-sections">{page.sections.map((s,i)=><section id={`sezione-${i}`} key={s.title}><h2>{s.title}</h2><p>{s.text}</p>{s.items&&<ul className="service-items">{s.items.map(item=><li key={item}><span aria-hidden="true"><ArrowUpRight size={17} className="inline"/></span>{item}</li>)}</ul>}</section>)}{page.external&&<Action href={page.external}>Visita il sito ufficiale</Action>}{article&&<ShareArticle title={page.title}/>}</div></div>{page.related&&<section className="related section"><div className="container"><Eyebrow>Potrebbe interessarti</Eyebrow><div className="related-grid">{page.related.map(slug=>{const p=findPage(slug)||topPages.find(x=>x.slug===slug);return p?<Link href={`/${slug}`} key={slug}><span>{p.title}</span><ArrowUpRight aria-hidden="true"/></Link>:null})}</div></div></section>}{page.slug==='azienda'&&<details id="dati-societari" className="container company-details" style={{scrollMarginTop:120}}>
 <summary style={{cursor:'pointer',fontSize:'1.2rem',fontWeight:600,paddingBlock:12}}>Dati societari</summary>
 <p>Univibe Group S.r.l.s. · Via Foggia 9, 74012 Crispiano (TA)</p>
 <p>C.F. e P. IVA 03473490732 · Registro Imprese di Brindisi-Taranto · REA TA 259508</p>
 <p><span data-nosnippet="">Capitale sociale € 300,00</span></p>
</details>}<ContactBand/></>}<StructuredData page={page} trail={crumb}/></>
}

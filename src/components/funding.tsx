import {Story} from '@/components/story';
import Link from 'next/link';
import {ArrowUpRight,ArrowDown,ExternalLink,MapPin,FileCheck2,Layers3,Waypoints,Server,ClipboardList} from 'lucide-react';
import {grants,grantsTitle,grantsSummary,reviewDate} from '@/content/bandi';
import {clusters} from '@/content/competencies';
import {findPage,type ContentPage} from '@/content/site';
import {Action,Breadcrumbs,Eyebrow} from './ui';
import {StructuredData} from './structured-data';
import {GrantList} from './grant-list';
const cta=(s=grantsTitle)=>'/contatti?interesse='+encodeURIComponent(s);
export function FundingHome(){
 return <section className="fund-home"><div className="container">
  <div><Eyebrow>Bandi e incentivi</Eyebrow><h2>Un investimento da finanziare?</h2>
  <p>Un nuovo gestionale, un laboratorio o la prima sede della tua impresa. Partiamo dal progetto e verifichiamo insieme quali incentivi approfondire.</p>
  <Action href="/bandi">Esplora i bandi</Action></div>
  <div className="fund-short">{[grants[0],grants[2],grants[6]].map(g=><Link href={'/bandi/'+g.slug} key={g.slug}><span>{g.area}</span><strong>{g.name}</strong><ArrowUpRight/></Link>)}</div>
 </div></section>
}
export function ExpertiseLinks({onlyIT=false}:{onlyIT?:boolean}){
 return <section className="container specialities"><Eyebrow>Servizi specialistici</Eyebrow>
 <h2>{onlyIT?'Server, reti e sistemi hardware':'Tecnologia e organizzazione'}</h2>
 <div className={onlyIT?'special-grid solo':'special-grid'}>{clusters.slice(0,onlyIT?1:3).map((g,i)=>{
 const Icon=[Server,Waypoints,Layers3][i];
 return <div key={g.label}><h3><Icon size={22}/>{g.label}</h3>{g.items.map(p=><Link href={'/'+p.slug} key={p.slug}>{p.title}<ArrowUpRight size={17}/></Link>)}</div>})}</div>
 <Link className="inline-link" href="/bandi">Bandi per l’innovazione <ArrowUpRight size={18}/></Link></section>
}
export function FundingPage({page}:{page:ContentPage}){
 const g=grants.find(g=>page.slug==='bandi/'+g.slug);
 const trail=g?[{label:'Bandi',href:'/bandi'},{label:g.name}]:[{label:'Bandi'}];
 const service=g?findPage('soluzioni/'+g.service):null;
 return <><StructuredData page={page} trail={trail}/>
 <section className="fund-hero"><div className="container">
 <Breadcrumbs items={trail}/>
 <div className="fund-split">
 <div><Eyebrow>{g?g.area:'Guida ai bandi per l’innovazione'}</Eyebrow>
 <h1>{page.title}</h1><p>{g?g.brief:grantsSummary}</p>
 <div className="fund-actions"><Action href={cta(page.title)}>{g?'Parliamo della misura':'Valuta il tuo progetto'}</Action>
 {!g&&<a href="#elenco">Tutti i bandi <ArrowDown size={18}/></a>}</div></div>
 {g?<aside className="fund-paper"><div><span className="fund-state" data-state={g.state}>{g.state}</span><small>{reviewDate}</small></div>
 <h2>Stato della misura</h2><p>{g.note}</p>
 <a href={g.source} target="_blank" rel="noopener noreferrer">Fonte ufficiale · {g.agency}<ExternalLink size={16}/></a></aside>:
 <div className="fund-steps"><h2>Come ti affianchiamo</h2>
 {[[MapPin,'Inquadramento','Esaminiamo la sede, il settore e l’investimento che hai in mente.'],[ClipboardList,'Progetto tecnico','Definiamo attività e preventivi con i fornitori coinvolti.'],[FileCheck2,'Attuazione','Seguiamo il collaudo e raccogliamo i documenti tecnici per la rendicontazione.']].map(([Component,t,d])=>{const Icon=Component as typeof MapPin;return <div key={String(t)}><Icon aria-hidden="true"/><div><h3>{String(t)}</h3><p>{String(d)}</p></div></div>})}
 </div>}
 </div></div></section>
 <Story slug={page.slug}/>
 {!g?<GrantList/>:<section className="container fund-detail">
 <div><Eyebrow>Un esempio concreto</Eyebrow><h2>Il contributo di Univibe</h2><p>{g.project}</p>
 {service&&<Action variant="text" href={'/'+service.slug}>{service.title}</Action>}</div>
 <div><h2>Da dove iniziare</h2><p>Indicaci il comune della sede, l’attività, l’investimento previsto e se hai già ordinato beni o servizi. Specifica anche se hai già presentato una domanda.</p>
 <p className="grant-disclaimer">Le condizioni possono cambiare dopo la data di verifica. L’ente gestore decide sull’ammissione e sulla disponibilità dei fondi.</p>
 <Action href="/bandi#elenco" variant="text">Confronta le altre misure</Action></div></section>}
 <section className="contact-band"><div className="container"><Eyebrow>Consulenza</Eyebrow><div className="contact-band-row"><h2>Quale investimento vuoi realizzare?</h2><Action href={cta(page.title)} variant="light">Descrivi il progetto</Action></div></div></section>
 </>
}

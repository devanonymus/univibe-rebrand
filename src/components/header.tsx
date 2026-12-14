'use client';
import Link from 'next/link';
import {useEffect,useRef,useState} from 'react';
import {usePathname} from 'next/navigation';
import {ChevronDown,Search,Menu,X,ArrowUpRight,ArrowLeft,ArrowRight,BadgePercent,Phone,Mail} from 'lucide-react';
import {Brand} from './ui';
import {Guide} from './explore';
import {eligiblePage,promoHref,softwarePromo} from '@/lib/promotion';
import {site} from '@/lib/config';
import {divisions,portfolio,sectors} from '@/content/site';
const groups = [
 {title:'Chi siamo',intro:'Tecnologia, innovazione e sviluppo aziendale.',links:[['Univibe Group','/azienda'],['Il nostro metodo','/metodo'],['Innovazione e ricerca','/innovazione'],['Ecosistema','/ecosistema'],['Collaborazioni','/partnership']]},
 {title:'Servizi',intro:'Sette aree di competenza, un unico interlocutore.',links:divisions.map(d=>[d.title,`/soluzioni/${d.slug}`])},
 {title:'Prodotti',intro:'Software e piattaforme proprietarie.',links:portfolio.map(p=>[p.title,`/${p.slug}`]).concat([['Ricerca e sviluppo','/innovazione'],['Altre iniziative','/ventures']])},
 {title:'Settori',intro:'Come possiamo aiutarti nel tuo settore?',links:sectors.map(([s,t])=>[t,`/settori/${s}`])},
];
export function Header(){
 const [active,setActive]=useState<number|null>(null),[mobile,setMobile]=useState(false);
 const header=useRef<HTMLElement>(null),trigger=useRef<HTMLButtonElement|null>(null),dialog=useRef<HTMLDialogElement>(null);
 const pathname=usePathname();
 useEffect(()=>{setActive(null);setMobile(false);dialog.current?.close();},[pathname]);
 // The mobile dialog sits outside the desktop header. Only listen for
 // outside presses while a desktop panel is actually open.
 useEffect(()=>{
   if(mobile || active===null) return;
   function close(event:PointerEvent){
     if(!header.current?.contains(event.target as Node)) setActive(null);
   }
   function key(event:KeyboardEvent){
     if(event.key==='Escape'){
       setActive(null);
       trigger.current?.focus();
     }
   }
   document.addEventListener('pointerdown',close);
   document.addEventListener('keydown',key);
   return ()=>{
     document.removeEventListener('pointerdown',close);
     document.removeEventListener('keydown',key);
   };
 },[active,mobile]);
 useEffect(()=>{
   if(mobile && active!==null) dialog.current?.querySelector<HTMLButtonElement>('nav button')?.focus();
 },[mobile,active]);
 function openMobile(){setActive(null);setMobile(true);dialog.current?.showModal()}
 function closeMobile(){dialog.current?.close();setMobile(false);setActive(null)}
 return <><a href="#main" className="skip-link">Vai al contenuto</a><div className="utility-bar" data-nosnippet=""><div className="container">
  {eligiblePage(pathname)?<a className="reopen-offer" href={promoHref} onClick={e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||typeof HTMLDialogElement==='undefined'||!HTMLDialogElement.prototype.showModal)return;
    e.preventDefault();setActive(null);window.dispatchEvent(new Event('univibe:promo'));
  }}><BadgePercent size={17} aria-hidden="true"/><strong>−{softwarePromo.percent}% sul software su misura</strong><span>Scopri l’offerta</span><ArrowRight size={15} aria-hidden="true"/></a>:
  <span>Tecnologia, innovazione e sviluppo aziendale</span>}
  <div><a href={`mailto:${site.email}`}><Mail size={14} aria-hidden="true"/>{site.email}</a><a href={site.phoneHref}><Phone size={14} aria-hidden="true"/>{site.phone}</a></div>
 </div></div><header className="header" ref={header} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setActive(null)}}>
 <div className="header-inner"><Link className="brand" href="/" aria-label="Univibe Group, homepage"><Brand/></Link>
 <nav aria-label="Navigazione principale" className="desktop-nav">{groups.map((g,i)=><button key={g.title} aria-expanded={active===i} aria-controls={`mega-${i}`} className={active===i?'nav-trigger active':'nav-trigger'} onClick={e=>{trigger.current=e.currentTarget;setActive(active===i?null:i)}}>{g.title}<ChevronDown size={13} aria-hidden="true"/></button>)}<Link href="/insights">Insights</Link></nav>
 <div className="header-actions">{pathname!=="/contatti"&&<Guide/>}<Link href="/cerca" className="icon-button" aria-label="Cerca nel sito"><Search size={20}/></Link><Link className="header-contact" href="/contatti">Contattaci <ArrowUpRight size={17} aria-hidden="true"/></Link><button className="mobile-toggle icon-button" aria-label="Apri menu" aria-expanded={mobile} onClick={openMobile}><Menu/></button></div></div>
 {active!==null&&!mobile&&<div className="mega" id={`mega-${active}`}><div className="container mega-grid"><div><p className="eyebrow">{groups[active].title}</p><h2>{groups[active].intro}</h2><Link className="inline-link" href={['/azienda','/soluzioni','/prodotti','/settori'][active]}>{['Scopri Univibe','Tutti i servizi','Tutti i prodotti','Tutti i settori'][active]} <ArrowUpRight size={18}/></Link></div><div className="mega-links">{groups[active].links.map(([title,url])=><Link key={url} href={url}>{title}<ArrowUpRight size={18} aria-hidden="true"/></Link>)}</div>{active===1&&softwarePromo.active?<aside className="mega-feature featured-software">
 <BadgePercent size={26} aria-hidden="true"/><h3>Software su misura</h3>
 <p>Richiedi un preventivo con il {softwarePromo.percent}% di sconto sullo sviluppo.</p>
 <Link href={promoHref} className="inline-link" onClick={()=>setActive(null)}>Richiedi il preventivo <ArrowRight size={18}/></Link>
 </aside>:<aside className="mega-feature"><span className="eyebrow">In evidenza</span><h3>Quale attività conviene digitalizzare per prima?</h3><p>Segui il percorso di una richiesta, dalla prima email alla risposta del commerciale.</p><Link className="inline-link" href="/insights/trasformazione-digitale-processi">Leggi la guida <ArrowUpRight size={18}/></Link></aside>}</div></div>}
 </header><dialog className="mobile-dialog" aria-label="Navigazione Univibe" ref={dialog} onClose={()=>{setMobile(false);setActive(null)}}><div className="mobile-top"><Link href="/" className="brand" onClick={closeMobile} aria-label="Univibe Group, homepage"><Brand/></Link><button className="icon-button" aria-label="Chiudi menu" onClick={closeMobile}><X/></button></div><nav aria-label="Menu mobile">{active===null?<>{groups.map((g,i)=><button key={g.title} onClick={()=>setActive(i)}>{g.title}<ChevronDown className="sub-arrow"/></button>)}{[['Insights','/insights'],['Carriere','/carriere'],['Contatti','/contatti'],['Cerca','/cerca']].map(([t,h])=><Link key={h} href={h} onClick={closeMobile}>{t}<ArrowUpRight/></Link>)}</>:<><button onClick={()=>setActive(null)}><ArrowLeft/> Menu principale</button><p className="eyebrow">{groups[active].title}</p><Link href={['/azienda','/soluzioni','/prodotti','/settori'][active]} onClick={closeMobile}>Vedi la sezione<ArrowUpRight/></Link>{groups[active].links.map(([t,h])=><Link key={h} href={h} onClick={closeMobile}>{t}<ArrowUpRight/></Link>)}</>}</nav><div className="mobile-contact">
 <Link href="/contatti" className="action action-primary" onClick={closeMobile}>Parla con noi <ArrowRight size={18} aria-hidden="true"/></Link>
 <a href={site.phoneHref} aria-label="Chiama Univibe"><Phone size={19} aria-hidden="true"/></a></div></dialog></>;
}

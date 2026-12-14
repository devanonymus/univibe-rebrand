'use client';
import {useState} from 'react';
import {ArrowUpRight,Search,X,Plus} from 'lucide-react';
import Link from 'next/link';
import {Action,Eyebrow} from './ui';
import {divisions} from '@/content/catalog';
import {softwarePromo,promoHref} from '@/lib/promotion';

const terms:Record<string,string>={
 'digital-engineering':'gestionale su misura programma ordini magazzino preventivi',
 'siti-web-e-commerce':'negozio online shop vendere internet',
 'marketing-comunicazione':'pubblicità sponsorizzate clienti instagram facebook',
 'it-infrastructure':'rete computer server wifi',
 'privacy-governance':'dati sicurezza cybersecurity',
 'growth-strategy':'vendite crescita',
 'formazione-professionale':'corsi dipendenti'
};
const normalize=(text:string)=>text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]/g,'');
const catalog=divisions.map(s=>({...s,index:normalize([s.title,s.description,...s.items,terms[s.slug]].join(' '))}));
export function ServiceFinder(){
 const [query,setQuery]=useState('');
 const parts=query.trim().split(/\s+/).map(normalize).filter(Boolean);
 const result=catalog.filter(s=>parts.every(part=>s.index.includes(part)));
 return <section className="home-section container columns services" id="servizi">
   <div className="section-copy">
    <Eyebrow>Servizi per le imprese</Eyebrow>
    <h2>Di cosa hai bisogno?</h2>
    <p>Cerca un’attività o apri una delle sette aree per scoprire come possiamo aiutarti.</p>
    <div className="finder-input">
     <Search size={20} aria-hidden="true"/>
     <input type="text" inputMode="search" aria-label="Cerca tra i servizi" placeholder="Prova CRM, SEO o privacy" value={query} onChange={e=>setQuery(e.target.value)} onKeyDown={e=>{if(e.key==='Escape')setQuery('')}}/>
     {query&&<button type="button" aria-label="Cancella ricerca" onClick={e=>{setQuery('');e.currentTarget.parentElement?.querySelector('input')?.focus()}}><X size={18}/></button>}
    </div>
    <div role="status" className="finder-status">{parts.length>0&&(result.length===0?'Nessun servizio trovato.':result.length===1?'Un’area trovata':result.length+' aree trovate')}</div>
    <Action href="/soluzioni" variant="text">Tutti i servizi</Action>
   </div>
   <div className="service-index">
    {result.map(s=><details key={s.slug+(parts.length?'search':'all')} open={parts.length>0&&result.length===1}>
     <summary>
      <span className="service-number" aria-hidden="true">{String(catalog.indexOf(s)+1).padStart(2,'0')}</span>
      <h3>{s.title}</h3>
      <Plus size={22} aria-hidden="true"/>
     </summary>
     <div className="service-description">
      <p>{s.description}</p>
      <ul>{s.items.map(item=><li key={item}>{item}</li>)}</ul>
      <div className="promo-inline">
       <Action href={`/soluzioni/${s.slug}`} variant="text">Scopri il servizio</Action>
       {softwarePromo.active&&s.slug===softwarePromo.service?<Link className="action action-text promo-link" href={promoHref}>Richiedi il {softwarePromo.percent}% di sconto <ArrowUpRight size={19} aria-hidden="true"/></Link>:
       <Link className="action action-text promo-link" href={`/contatti?tipo=commerciale&interesse=${encodeURIComponent(s.title)}`}>Chiedi un preventivo <ArrowUpRight size={19} aria-hidden="true"/></Link>}
      </div>
     </div>
    </details>)}
    {!result.length&&<div className="finder-empty"><h3>Raccontaci il tuo progetto</h3><p>Prova una parola diversa o descrivi cosa vorresti fare. Ti aiutiamo a individuare il servizio più adatto.</p><Action href="/contatti">Parla con noi</Action></div>}
   </div>
  </section>
}

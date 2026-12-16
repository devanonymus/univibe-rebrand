import {Story,Photo} from '@/components/story';
import {FundingHome} from '@/components/funding';
import {ServiceFinder} from '@/components/service-finder';
import {introduction,divisions} from '@/content/catalog';
import type {Metadata} from 'next';
import Link from 'next/link';
import Image from 'next/image';
import {ArrowUpRight, Phone, Mail, Code2, TrendingUp, Globe, Network, ShieldCheck, ArrowDown, Plus, ChartNoAxesCombined, GraduationCap, Layers} from 'lucide-react';
import {ProductHighlights} from '@/components/offer';
import {Action,Eyebrow} from '@/components/ui';
import {articles} from '@/content/site';
import {site} from '@/lib/config';

import {seoMetadata,home} from '@/lib/seo';
import {StructuredData} from '@/components/structured-data';
export const metadata:Metadata=seoMetadata(home);
const icons:Record<string,typeof Code2>={
 'digital-engineering':Code2,'siti-web-e-commerce':Globe,'marketing-comunicazione':TrendingUp,
 'it-infrastructure':Network,'privacy-governance':ShieldCheck,'growth-strategy':ChartNoAxesCombined,
 'formazione-professionale':GraduationCap
};
const services=divisions.map(d=>({...d,icon:icons[d.slug]}));

const steps=[
 ['Analisi','Seguiamo un’attività dall’inizio alla fine, insieme a chi la svolge. Individuiamo i passaggi lenti e quelli che si ripetono.'],
 ['Proposta','Ricevi un piano con attività, tempi, costi e responsabilità. Decidiamo insieme da dove partire.'],
 ['Sviluppo e prove','Ti mostriamo il lavoro per fasi. Il tuo team prova ogni funzione su casi che conosce e ci segnala cosa correggere.'],
 ['Avvio e assistenza','Affianchiamo chi userà gli strumenti e concordiamo come gestire formazione, manutenzione e aggiornamenti.']
];

const questions=[
 ['Cosa serve per chiedere un preventivo?','Bastano una breve descrizione della tua attività, il problema che vuoi risolvere e le eventuali scadenze. Se hai già un sito o un gestionale, indicaci quale usi.'],
 ['Posso affidarmi a voi per un solo servizio?','Sì. Puoi chiederci anche un singolo intervento, come il rifacimento di un sito, la gestione di una campagna o la verifica della rete aziendale.'],
 ['Posso tenere il gestionale che uso già?','Controlliamo quali dati il gestionale può scambiare con gli altri strumenti. Se il collegamento è possibile, ti spieghiamo come realizzarlo e quanto costa.'],
 ['Come definite costi e tempi?','Valutiamo le attività necessarie, le integrazioni e le scadenze. Nella proposta distinguiamo il costo del lavoro da licenze, servizi esterni e budget pubblicitario.'],
 ['Che assistenza offrite dopo la consegna?','Possiamo formare il personale, gestire gli aggiornamenti e intervenire in caso di problemi. Concordiamo in anticipo modalità, tempi di risposta e costi.']
];

export default function Home(){
 return <div className="commercial-home"><StructuredData/>
  <section className="commercial-hero" id="home" aria-labelledby="hero-title">
   <div className="container commercial-hero-grid">
    <div className="commercial-hero-copy">
     <h1 id="hero-title">Software su misura<br/>e strategie digitali<br/><span>per la tua impresa.</span></h1>
     <p>Colleghiamo i tuoi strumenti di lavoro, automatizziamo le attività ripetitive e ti aiutiamo a trovare nuovi clienti online.</p>
     <div className="commercial-actions">
      <Action href="/contatti?tipo=commerciale">Chiedi un preventivo</Action>
      <a className="call-action" href="#servizi">Esplora i servizi <ArrowDown size={17} aria-hidden="true"/></a>
     </div>
    </div>
    <div className="layer-image">
     <Image src="/images/tecnologia-univibe.webp" width={1536} height={1024} sizes="(max-width:760px) 118vw, 65vw" priority unoptimized alt=""/>
     <Link href="/soluzioni/digital-engineering" className="layer-label top-label"><Code2 size={17} aria-hidden="true"/> Software <ArrowUpRight size={14} aria-hidden="true"/></Link>
     <Link href="/soluzioni/marketing-comunicazione" className="layer-label middle-label"><TrendingUp size={17} aria-hidden="true"/> Marketing <ArrowUpRight size={14} aria-hidden="true"/></Link>
     <Link href="/soluzioni/server-e-reti" className="layer-label bottom-label"><Network size={17} aria-hidden="true"/> Server e reti <ArrowUpRight size={14} aria-hidden="true"/></Link>
    </div>
   </div>
  </section>
  <nav className="service-shortcuts" aria-label="Vai alle soluzioni">
   <div className="container">
    {services.map(s=><Link key={s.slug} href={`/soluzioni/${s.slug}`}><s.icon size={22} strokeWidth={1.6} aria-hidden="true"/>{s.short}<ArrowUpRight size={16} aria-hidden="true"/></Link>)}
    <Link className="all-services-link" href="/soluzioni"><Layers size={18} aria-hidden="true"/>Tutti i servizi</Link>
   </div>
  </nav>

  <Story slug="index"/>
  <ServiceFinder/>
  <FundingHome/>

  <section className="home-section portfolio-section" id="prodotti">
   <div className="container" id="progetti">
    <div className="section-heading">
     <div><Eyebrow>Prodotti Univibe</Eyebrow><h2>I software e le piattaforme di Univibe</h2></div>
     <Action href="/prodotti" variant="text">Tutti i prodotti</Action>
    </div>
    <ProductHighlights/>
   </div>
  </section>

  <section className="container home-section columns method" id="azienda">
   <div className="section-copy">
    <Eyebrow>Univibe Group</Eyebrow>
    <h2>Come lavoriamo</h2>
    <p>{introduction} La nostra sede operativa è a Taranto, in Puglia.</p>
    <Action href="/azienda" variant="text">Conosci Univibe</Action>
    <Photo photo="metodo.webp" alt="Schemi e appunti per organizzare le fasi di un progetto"/>
   </div>
   <ol className="steps" id="metodo">
    {steps.map(([title,text],i)=><li key={title}>
     <span aria-hidden="true">0{i+1}</span><div><h3>{title}</h3><p>{text}</p></div>
    </li>)}
   </ol>
  </section>

  <section className="journal-section">
   <div className="home-section container">
    <div className="section-heading">
     <div><Eyebrow>Insights</Eyebrow><h2>Guide per le imprese</h2></div>
     <Action href="/insights" variant="text">Tutte le guide</Action>
    </div>
    <div className="journal-list">
     {articles.map(a=><Link key={a.slug} href={`/${a.slug}`}>
      <span>{a.category}</span><h3>{a.title}</h3><ArrowUpRight aria-hidden="true"/>
     </Link>)}
    </div>
   </div>
  </section>

  <section className="home-section container columns faq-section">
   <div className="section-copy">
    <Eyebrow>Prima di iniziare</Eyebrow>
    <h2>Domande frequenti</h2>
    <Action href="/contatti" variant="text">Fai una domanda</Action>
   </div>
   <div className="faq-list">
    {questions.map(([q,a],i)=><details key={q} open={i===0}>
     <summary>{q}<Plus size={20} aria-hidden="true"/></summary><p>{a}</p>
    </details>)}
   </div>
  </section>

  <section className="commercial-contact" id="parliamone">
   <div className="container home-section columns" id="contatti">
    <div className="section-copy">
     <Eyebrow>Contatti</Eyebrow>
     <h2>Che progetto hai in mente?</h2>
     <p>Dicci cosa vuoi realizzare, quali strumenti usi e quando vorresti partire.</p>
    </div>
    <div className="contact-choice">
     <Action href="/contatti">Richiedi una consulenza</Action>
     <a href={site.phoneHref}><Phone size={19} aria-hidden="true"/>{site.phone}</a>
     <a href={`mailto:${site.email}`}><Mail size={19} aria-hidden="true"/>{site.email}</a>
    </div>
   </div>
  </section>
 </div>
}

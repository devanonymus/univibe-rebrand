import {ArrowDown, Check, MapPin, Plus, Store, Coffee, BedDouble, Building2} from 'lucide-react';
import {Eyebrow,Action} from './ui';
import {StructuredData} from './structured-data';
import {offers,whatsappNfc,type Pack} from '@/lib/nfc';
import {findPage} from '@/content/site';

const answers=[
  ['Serve un abbonamento?', 'No, non ci sono canoni periodici.'],
  ['Devo configurarla io?', 'No, la configurazione iniziale è inclusa. Colleghiamo ogni targhetta al profilo Google concordato con te.'],
  ['Funziona con qualsiasi telefono?', 'Serve uno smartphone con NFC compatibile. Le impostazioni e il funzionamento dipendono dal dispositivo.'],
  ['Serve un’app per leggere la targhetta?', 'Se lo smartphone legge i collegamenti NFC in modo nativo, non serve un’app dedicata.'],
  ['Per lasciare la recensione serve un account?', 'Sì, per pubblicare la recensione è necessario accedere a un account Google.'],
  ['Garantisce recensioni a cinque stelle?', 'No. La targhetta facilita l’accesso alla pagina. Il cliente sceglie la valutazione e decide se pubblicare la recensione.'],
  ['Si può applicare sul metallo?', 'Queste targhette non sono proposte come anti-metal. Concordiamo un supporto non metallico e verifichiamo insieme la lettura.'],
  ['Posso cambiare il collegamento?', 'Le targhette sono riscrivibili finché non vengono bloccate. Contattaci per concordare l’aggiornamento.'],
  ['Come avviene la consegna?', 'Consegniamo di persona su appuntamento a Taranto e provincia. Confermiamo con te modalità ed eventuali costi prima dell’ordine.'],
];
const places=[
  [Store,'Negozi e saloni','Vicino alla cassa.'],
  [Coffee,'Bar e ristoranti','Sul banco o sui tavoli.'],
  [BedDouble,'B&B e strutture ricettive','Nelle camere o alla reception.'],
  [Building2,'Altre attività aperte al pubblico','Nel punto in cui incontri i clienti.'],
] as const;

function WhatsApp({children,pack}:{children:string;pack?:Pack}){
  return <a className="action action-primary nfc-contact" href={whatsappNfc(pack)}
    aria-label={pack?children+' · '+pack.title+' a '+pack.price:children}>
    <svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor" aria-hidden="true">
      <path fillRule="evenodd" d="M12 1A11 11 0 0 0 2.5 17.5L1 23l5.7-1.5A11 11 0 1 0 12 1Zm0 2a9 9 0 1 1-5 16.5l-3.1.8.8-3.1A9 9 0 0 1 12 3Zm-4 4c-.5.1-1.3 1-1.3 2.3 0 2.1 2.8 6.4 7.3 7.6 1.4.4 3.2-.3 3.4-1.7.1-.6.1-.8-.2-1l-2.5-1.1c-.3-.1-.5 0-.7.3l-1 1.1c-1.7-.7-3-1.8-3.7-3.3l.9-1.2c.2-.3.1-.5 0-.8l-.9-2C9.1 6.9 8.5 7 8 7Z"/>
    </svg>{children}
  </a>;
}

function Plaque({tone}:{tone:'blue'|'black'}){
  return <div className={'nfc-plaque '+tone} aria-hidden="true">
    <svg viewBox="0 0 88 88" fill="none" stroke="currentColor" strokeWidth="5.6" strokeLinecap="round">
      {[0,1,2,3].map(i=><path key={i} d={`M${18+i*13} ${34-i*8} q${6+i*5} ${10+i*8} 0 ${20+i*16}`}/>)}
    </svg>
    <b>Recensioni<br/>Google</b>
    <span>Avvicina il telefono</span>
  </div>;
}

export function NfcPage(){
 const page=findPage('prodotti/soluzioni-nfc')!;
 return <article className="nfc">
  <StructuredData page={{...page,title:'Targhette NFC per recensioni Google a Taranto'}} trail={[{label:'Prodotti',href:'/prodotti'},{label:'Soluzioni NFC'}]}/>
  <section className="nfc-intro container">
    <div className="nfc-copy">
      <Eyebrow>Per le attività di Taranto e provincia</Eyebrow>
      <h1>Le recensioni Google, <span>a portata di telefono.</span></h1>
      <p className="nfc-lead">Il cliente avvicina lo smartphone alla targhetta e apre il collegamento per lasciare una recensione alla tua attività. La ricevi già configurata, senza abbonamenti.</p>
      <p className="nfc-price">Da <strong>{offers[0].price}</strong> IVA inclusa</p>
      <ul className="nfc-benefits">{['Configurazione inclusa','Consegna su appuntamento'].map(s=><li key={s}><Check size={17} aria-hidden/>{s}</li>)}</ul>
      <div className="nfc-actions"><WhatsApp>Richiedi su WhatsApp</WhatsApp><a href="#offerte">Scopri le offerte <ArrowDown size={18} aria-hidden/></a></div>
    </div>
    <figure className="nfc-product">
      <div className="nfc-stage"><Plaque tone="black"/><Plaque tone="blue"/></div>
      <figcaption><strong>Targhetta adesiva quadrata in acrilico rigido</strong><span>Blu o nera · Solo NFC, senza QR</span><small>Illustrazione del prodotto</small></figcaption>
    </figure>
  </section>
  <section className="nfc-how"><div className="container nfc-grid">
    <div><h2>Come funziona</h2><p>Il cliente avvicina uno smartphone NFC compatibile alla targhetta e tocca l’eventuale notifica per aprire il collegamento. Poi sceglie se scrivere e pubblicare la recensione.</p></div>
    <ol>{['Scegli quante targhette ti servono.','Noi le colleghiamo alla tua attività Google.','Concordiamo la consegna e verifichiamo insieme il funzionamento.'].map((step,i)=><li key={step}><span aria-hidden>0{i+1}</span>{step}</li>)}</ol>
  </div></section>
  <section id="offerte" className="container nfc-section">
    <Eyebrow>Le offerte</Eyebrow><h2>Scegli la quantità</h2>
    <p>Per ogni targhetta concordiamo con te il profilo Google a cui collegarla.</p>
    <div className="nfc-deals">{offers.map(pack=><div key={pack.count}>
      <h3>{pack.title}</h3>
      <p><strong>{pack.price}</strong> IVA inclusa</p>
      <span><Check size={17} aria-hidden/> Configurazione inclusa</span>
      <WhatsApp pack={pack}>Richiedi su WhatsApp</WhatsApp>
    </div>)}</div>
    <p className="nfc-note">Su WhatsApp invii una richiesta d’ordine da confermare, senza pagamento online. Concordiamo modalità ed eventuali costi di consegna prima dell’ordine.</p>
  </section>
  <section className="container nfc-section nfc-places">
    <h2>Dove utilizzarle</h2>
    <div>{places.map(([Icon,title,description])=><div key={title}><Icon size={34} strokeWidth={1.6} aria-hidden/><h3>{title}</h3><p>{description}</p></div>)}</div>
  </section>
  <section className="nfc-local"><div className="container nfc-grid">
    <div><MapPin size={35} aria-hidden/><h2>Univibe a Taranto e provincia</h2></div>
    <p>Parli direttamente con noi. Configuriamo le targhette e concordiamo la consegna presso la tua attività a Taranto e provincia.</p>
  </div></section>
  <section className="container nfc-section nfc-grid nfc-faq">
    <h2>Domande frequenti</h2>
    <div>{answers.map(([question,answer])=><details key={question}><summary>{question}<Plus size={20} aria-hidden/></summary><p>{answer}</p></details>)}</div>
  </section>
  <section className="nfc-end"><div className="container nfc-grid">
    <h2>Quante targhette servono alla tua attività?</h2>
    <div><p>Da {offers[0].price} IVA inclusa</p><WhatsApp>Parliamone su WhatsApp</WhatsApp></div>
  </div></section>
  <section className="container nfc-other"><div><h2>Altre soluzioni NFC</h2><p>Usa l’NFC anche per condividere contatti digitali, cataloghi, menu e altri collegamenti della tua attività.</p></div>
    <Action href="/contatti?interesse=Soluzioni%20NFC" variant="text">Chiedi informazioni</Action>
  </section>
  <div className="nfc-dock"><span>Da {offers[0].price}<small>IVA inclusa</small></span><WhatsApp>Richiedi su WhatsApp</WhatsApp></div>
 </article>;
}

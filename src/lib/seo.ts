import type {Metadata} from 'next';
import {site} from './config';

export const hiddenRoutes=new Set(['cerca','note-legali','privacy-policy','cookie-policy']);
export const titles:Record<string,string>={
 '':'Software su misura e servizi digitali a Taranto',
 bandi:'Bandi e incentivi per le imprese a Taranto e in Puglia',
 'soluzioni/server-e-reti':'Server e reti aziendali a Taranto',
 'soluzioni/sistemi-hardware':'Sistemi hardware e postazioni per aziende',
 'soluzioni/it-infrastructure':'Infrastrutture IT, server e assistenza aziendale',
 azienda:'Chi siamo e cosa facciamo a Taranto',
 soluzioni:'Servizi digitali per aziende e professionisti',
 prodotti:'Software gestionali, CRM e piattaforme',
 settori:'Soluzioni digitali per settore',
 insights:'Guide su software, marketing e processi aziendali',
 contatti:'Contatti e richieste di preventivo a Taranto',
 'soluzioni/digital-engineering':'Sviluppo software su misura, gestionali e app',
 'soluzioni/siti-web-e-commerce':'Realizzazione siti web ed e-commerce a Taranto',
 'soluzioni/marketing-comunicazione':'Marketing digitale, social e campagne Google Ads',
 'soluzioni/privacy-governance':'Consulenza GDPR e DPO esterno per aziende',
 'soluzioni/growth-strategy':'Strategia commerciale e sviluppo delle vendite',
 'soluzioni/formazione-professionale':'Formazione aziendale su AI, privacy e informatica',

 'soluzioni/it-consulting':'Consulenza IT e scelta del gestionale',
 'soluzioni/seo-sem':'Consulenza SEO e campagne sulla rete di ricerca',
 'soluzioni/ai-automation':'Automazione dei processi aziendali con AI',
 'prodotti/serravia':'Serravia CRM per lead, trattative e vendite',
 'prodotti/salon-pro':'Salon Pro, gestionale per parrucchieri e saloni',
 'prodotti/soluzioni-nfc':'Targhette NFC per recensioni Google a Taranto',
 'ventures/dimora':'Progetto Dimora, piattaforma per casa ed edilizia',
 'prodotti/uviq':'UVIQ, agenti AI per il marketing',
 'prodotti/planvibe':'Planvibe, pianificazione aziendale',
 'innovazione/netaudit-pro':'NetAudit Pro per gli audit di rete',
 'settori/industria-manifattura':'Software per produzione e aziende manifatturiere',
 'settori/retail-commercio':'E-commerce e software per il commercio',
 'settori/edilizia-immobiliare':'CRM e strumenti digitali per aziende edili',
 'settori/sanita':'Soluzioni digitali per strutture sanitarie',
 'settori/beauty-wellness':'Software per saloni e centri estetici',
 'settori/food-hospitality':'Soluzioni digitali per food e ospitalità',
 'settori/formazione':'Piattaforme per enti di formazione',
 'settori/servizi-professionali':'Digitalizzazione per studi professionali',
 'consulenza/trasformazione-digitale':'Trasformazione digitale dei processi aziendali'
};
const descriptions:Record<string,string>={
 'prodotti/soluzioni-nfc':'Targhette adesive NFC per recensioni Google da 19,90 € IVA inclusa. Configurazione inclusa e consegna su appuntamento a Taranto e provincia.',
 '':'A Taranto, in Puglia, sviluppiamo software su misura, app, siti ed e-commerce. Scopri i servizi IT e marketing di Univibe e chiedi un preventivo.',
 azienda:'Conosci Univibe Group, il team di Taranto che affianca le imprese nello sviluppo software, nella consulenza IT e nella crescita commerciale.',
 contatti:'Chiedi un preventivo per software, siti web o consulenza digitale. Scrivi a Univibe Group o chiama la sede operativa di Taranto.',
 'soluzioni/digital-engineering':'Cerchi una software house a Taranto? Sviluppiamo gestionali, CRM, ERP e app collegati ai tuoi sistemi. Descrivi il progetto e chiedi un preventivo.',
 'soluzioni/siti-web-e-commerce':'Dai siti per studi professionali ai negozi B2B e B2C con listini riservati. Scopri come colleghiamo catalogo, ordini e magazzino.',
 'soluzioni/it-consulting':'Valuta se aggiornare o sostituire il gestionale. Confrontiamo integrazioni, costi e attività necessarie per trasferire dati e formare il personale.',
 'soluzioni/seo-sem':'Scegli le ricerche più utili per la tua impresa. Colleghiamo pagine, annunci Google Ads e richieste di preventivo per misurare i risultati.',
 'prodotti/serravia':'Organizza contatti, offerte e campagne pubblicitarie con Serravia. Scopri come seguire ogni trattativa e richiedi una presentazione.',
 'prodotti/salon-pro':'Con Salon Pro gestisci appuntamenti, clienti, vendite e magazzino di saloni, barber shop e centri estetici. Richiedi una presentazione.'
};
export type Entry={slug:string;title:string;description:string;kind?:string;date?:string};
export const home:Entry={slug:'',title:titles[''],description:descriptions['']};
export const absolute=(slug:string)=>new URL('/'+slug,site.url).href;
export function seoMetadata(p:Entry):Metadata{
 const title=(titles[p.slug]||p.title)+' | '+site.name;
 const description=descriptions[p.slug]||p.description;
 const url=absolute(p.slug);
 const index=site.indexable&&!hiddenRoutes.has(p.slug);
 const image=p.slug==='prodotti/soluzioni-nfc'?
  {url:absolute('images/nfc-taranto.png'),width:1200,height:630,alt:'Targhette NFC per recensioni Google a Taranto e provincia, da 19,90 € IVA inclusa'}:
  {url:absolute('opengraph-image'),width:1200,height:630,alt:site.name};
 return {
   title:{absolute:title},description,alternates:{canonical:url},
   robots:{index,follow:site.indexable,...(index?{googleBot:{index:true,follow:true,'max-image-preview':'large' as const,'max-snippet':-1}}:{})},
   openGraph:{title,description,url,siteName:site.name,locale:'it_IT',images:[image],
    ...(p.kind==='article'?{type:'article' as const,publishedTime:p.date}:{type:'website' as const})},
   twitter:{card:'summary_large_image',title,description,images:[image]}
 };
}

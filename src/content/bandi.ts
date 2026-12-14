import type {ContentPage} from './site';

const jtf='https://pugliasviluppo.eu/it/just-transition-fund-avvisi-per-la-provincia-di-taranto';
const nuove='https://pugliasviluppo.eu/it/finanziamenti-per-la-creazione-di-impresa';
const micro='https://pugliasviluppo.eu/it/sviluppo-aziendale-micro-imprese';
const inv='https://www.invitalia.it/incentivi-e-strumenti/';
export const reviewDate='14 dicembre 2026';
export const grantsTitle='Bandi e incentivi per le imprese';
export type Grant={slug:string;name:string;area:'Puglia'|'Taranto'|'Italia'|'Mezzogiorno';state:string;brief:string;note:string;project:string;source:string;agency:string;service:string};
const rows:[string,string,Grant['area'],string,string,string,string,string,string,string][]=[
['trasformazioni-taranto','Trasformazioni per Taranto','Taranto','Verifica fondi',
'Innovazione dei processi e dei servizi nelle imprese della provincia di Taranto.',
'La scheda regionale indica il 31 dicembre 2026 alle 14 come termine massimo, salvo esaurimento anticipato. Verifica la disponibilità dello sportello prima di programmare una domanda.',
'Per collegare produzione e magazzino, descriviamo come registri oggi i movimenti e dove si generano errori. Separiamo le attività di consulenza dallo sviluppo e dagli acquisti.','https://www.sistema.puglia.it/portal/pls/portal/sispuglia.ges_blob.p_retrieve?p_cname=testo&p_cname_mime=mime_type_testo&p_esito=0&p_name_allegato=&p_rowid=AAAh67AB%2BAAOyVtAAE&p_tname=sispuglia.documenti','Sistema Puglia','analisi-processi'],
['tecnonidi-jtf-taranto','TecnoNidi JTF Taranto','Taranto','A sportello',
'Per startup tecnologiche e piccole imprese innovative che sviluppano un progetto nel territorio ionico.',
'Puglia Sviluppo indica una procedura a sportello. Controlla i requisiti di innovazione e quelli dell’unità locale nella provincia di Taranto.',
'Partiamo dal prototipo e distinguiamo le funzioni già pronte da quelle da sviluppare. Prepariamo una sequenza di prove tecniche e un preventivo per ciascuna fase.',jtf,'Puglia Sviluppo','sviluppo-progetti'],
['tecnonidi-puglia','TecnoNidi Puglia','Puglia','A sportello',
'Per portare sul mercato prodotti e servizi tecnologici frutto di attività di ricerca e sviluppo.',
'Misura regionale a sportello fino a disponibilità delle risorse. Verifica come documentare la componente innovativa e le attività di ricerca già realizzate.',
'Raccogliamo le evidenze tecniche e confrontiamo il prodotto con le soluzioni disponibili. Definiamo insieme i costi per passare dalla sperimentazione a una prima versione utilizzabile.',nuove,'Puglia Sviluppo','fabbisogni-innovazione'],
['nidi-taranto','NIDI Taranto','Taranto','A sportello',
'Nuove iniziative di microimpresa nell’area di Taranto, nell’ambito del Just Transition Fund.',
'La misura territoriale risulta a sportello. Verifica le condizioni personali dei proponenti, la sede e il settore ammesso prima di avviare l’attività.',
'Per un nuovo punto vendita stimiamo il costo delle postazioni, della rete e della gestione degli ordini. Distinguiamo gli acquisti iniziali dai costi ricorrenti.',jtf,'Puglia Sviluppo','sistemi-hardware'],
['nidi-puglia','NIDI Puglia','Puglia','Da verificare',
'Avvio di microimprese in Puglia da parte di persone che rientrano nelle categorie previste da NIDI.',
'La scheda regionale descrive il sostegno agli investimenti e alle spese di gestione. Verifica le condizioni dei soci, la data di costituzione e la disponibilità residua.',
'Costruiamo l’elenco degli strumenti necessari per aprire. Per uno studio, ad esempio, valutiamo postazioni, agenda digitale e sito, evidenziando costi iniziali e canoni.',nuove,'Puglia Sviluppo','siti-web-e-commerce'],
['reti-taranto','Reti per Taranto','Taranto','Da verificare',
'Ricerca collaborativa tra imprese e organismi di ricerca per diversificare l’economia del territorio.',
'Controlla l’edizione di riferimento, la composizione del raggruppamento e la finestra di presentazione sul portale regionale. La disponibilità dipende dalle risorse residue.',
'Traduciamo il progetto congiunto in attività assegnate ai partner. Individuiamo i dati da scambiare, le responsabilità e le prove che documentano il risultato di ogni fase.','https://jtf-taranto.regione.puglia.it/web/ricerca-e-relazioni-internazionali/-/avviso-pubblico-reti-per-taranto-sostegno-alla-ricerca-collaborativa-per-la-transizione-e-diversificazione-dell-economia-locale-','Regione Puglia','modelli-organizzativi'],
['resto-al-sud-2','Resto al Sud 2.0','Mezzogiorno','A sportello',
'Per giovani tra 18 e 34 anni che intendono avviare un’attività autonoma o imprenditoriale nel Mezzogiorno.',
'Verifica con Invitalia la condizione lavorativa richiesta, la sede, il settore e i tempi di avvio. Il requisito di età da solo non determina l’accesso.',
'Per una nuova attività di servizi confrontiamo due scenari di avvio, con strumenti essenziali o con un gestionale integrato. Indichiamo quali voci richiedono un preventivo.',inv+'resto-al-sud-20','Invitalia','it-consulting'],
['minipia-taranto','MiniPIA Taranto','Taranto','Sospeso',
'Progetti di investimento e innovazione per piccole realtà produttive nella provincia di Taranto.',
'Puglia Sviluppo segnala la sospensione delle nuove istanze. Per le pratiche già avviate controlla le comunicazioni relative al tuo progetto.',
'Se stai rinnovando una linea produttiva, mappiamo le informazioni che le macchine devono scambiare con il gestionale e stimiamo le attività di integrazione.',jtf,'Puglia Sviluppo','digital-engineering'],
['minipia-puglia','MiniPIA Puglia','Puglia','Sospeso',
'Programmi integrati che affiancano investimenti produttivi e innovazione nelle micro e piccole imprese.',
'La scheda di Puglia Sviluppo riporta la sospensione delle nuove istanze del 3 marzo 2026. Eventuali riaperture richiedono un nuovo controllo.',
'Per il rinnovo del magazzino separiamo attrezzature, integrazioni software e cambiamenti organizzativi. Definiamo per ciascuno un costo e un risultato verificabile.','https://pugliasviluppo.eu/it/sviluppo-aziendale-piccole-imprese','Puglia Sviluppo','analisi-processi'],
['minipia-turismo','MiniPIA Turismo','Puglia','Sospeso',
'Investimenti nelle strutture turistiche pugliesi e innovazione dei servizi di accoglienza.',
'Puglia Sviluppo segnala la sospensione delle nuove istanze. Prima di pianificare i lavori controlla quali strutture e quali interventi rientrano nell’avviso.',
'Per una struttura ricettiva studiamo l’integrazione fra prenotazioni dirette, gestionale e rete Wi-Fi per gli ospiti. Indichiamo i costi distinti per sistema.','https://pugliasviluppo.eu/it/sviluppo-aziendale-microimprese-turistiche','Puglia Sviluppo','reti-aziendali'],
['trasformazioni-puglia','Trasformazioni Puglia','Puglia','Da verificare',
'Servizi per l’innovazione digitale dei processi nelle micro, piccole e medie imprese pugliesi.',
'Consulta il portale regionale per le comunicazioni sulla riapertura dello sportello. Una scadenza riportata nel bando originario non conferma la disponibilità attuale.',
'Confrontiamo il processo di oggi con quello previsto dopo la digitalizzazione. Stimiamo i tempi risparmiati e prepariamo i dati di partenza per misurare il cambiamento.','https://www.sistema.puglia.it/trasformazioni','Sistema Puglia','fabbisogni-innovazione'],
['finanziamento-taranto','Puglia Moltiplica · Finanziamento Taranto','Taranto','Sospeso',
'Finanziamento JTF per investimenti di micro e piccole imprese della provincia di Taranto.',
'Puglia Sviluppo segnala domande sospese dal 10 dicembre 2026 per esaurimento della dotazione. Prima di proseguire occorre una comunicazione di riapertura.',
'Per una piccola impresa commerciale confrontiamo il rinnovo delle postazioni con la sostituzione del server. Evidenziamo priorità, tempi di fermo e costi di manutenzione.',jtf,'Puglia Sviluppo','server-e-reti'],
['microprestito-puglia','Puglia Moltiplica · Microprestito Puglia','Puglia','In preparazione',
'Accesso al credito per microimprese pugliesi con progetti di investimento e transizione digitale o ambientale.',
'L’avviso del 10 dicembre 2026 riguarda la selezione degli operatori finanziari. Per le microimprese occorre attendere le istruzioni rivolte ai beneficiari.',
'Prepariamo una lista degli investimenti digitali necessari e dei preventivi da chiedere. Distinguiamo hardware, licenze e servizi per confrontare offerte equivalenti.',micro,'Puglia Sviluppo','sistemi-hardware'],
['zes-unica','Credito d’imposta ZES Unica 2026','Mezzogiorno','Finestra chiusa',
'Credito d’imposta per investimenti destinati a strutture produttive nei territori ammessi della ZES Unica.',
'La comunicazione iniziale 2026 si è chiusa il 30 maggio. Per chi ha già trasmesso la comunicazione, il Dipartimento indica il periodo dal 3 al 17 gennaio 2027 per l’integrativa. Verifica la posizione con il commercialista.',
'Organizziamo schede tecniche, preventivi e documenti di consegna dei beni per il tuo consulente fiscale, che valuterà la spettanza del credito.','https://www.dipartimentosud.gov.it/it/credito-di-imposta/','Dipartimento per le politiche di coesione e per il Sud','audit-progetti'],
['simest-transizione','SIMEST · Transizione digitale o ecologica','Italia','Da verificare',
'Investimenti digitali o ambientali per imprese italiane che vogliono rafforzare la competitività internazionale.',
'Controlla sul portale SIMEST i requisiti legati ai mercati esteri, le voci di spesa e le condizioni applicabili alla tua impresa.',
'Per le vendite all’estero analizziamo come collegare il catalogo multilingue a listini, ordini e logistica. Prepariamo una stima per le singole integrazioni.','https://www.simest.it/per-le-imprese/finanziamenti-agevolati/finanziamenti-agevolati-internazionalizzazione/transizione-digitale-o-ecologica','SIMEST','siti-web-e-commerce'],
['smart-start-italia','Smart&Start Italia','Italia','A sportello',
'Avvio e crescita di startup innovative con progetti a significativo contenuto tecnologico.',
'La domanda passa da Invitalia. Controlla i requisiti per la costituzione o l’iscrizione della startup e la coerenza del piano tecnologico con le attività previste.',
'Definiamo la prima versione della piattaforma, i costi di sviluppo e le prove con i primi utenti. Distinguiamo attività interne e lavorazioni affidate a fornitori.',inv+'smartstart-italia','Invitalia','sviluppo-progetti'],
['investimenti-sostenibili-4-0','Investimenti sostenibili 4.0 · Bando 2026','Mezzogiorno','Chiuso',
'Investimenti delle PMI nelle regioni ammesse per migliorare processi produttivi, tecnologia e sostenibilità.',
'Invitalia indica la chiusura dello sportello dal 7 ottobre 2026 per esaurimento delle risorse. La scheda è disponibile per consultazione.',
'Per un investimento già avviato verifichiamo le specifiche dei sistemi installati e prepariamo una matrice delle funzioni collaudate rispetto al progetto iniziale.',inv+'investimenti-sostenibili-40-bando-2026','Invitalia','audit-progetti']
];
export const grants:Grant[]=rows.map(([slug,name,area,state,brief,note,project,source,agency,service])=>({slug,name,area,state,brief,note,project,source,agency,service}));
export const grantPages:ContentPage[]=grants.map(g=>({
 slug:'bandi/'+g.slug,title:g.name,eyebrow:g.area,description:g.brief,category:'Bandi e incentivi',
 sections:[{title:'Stato della misura',text:g.note},{title:'Come ti affianchiamo',text:g.project}],related:['soluzioni/'+g.service,'bandi']
}));
export const grantsSummary='Esplora gli incentivi per innovazione, nuove imprese e investimenti in Puglia, a Taranto e in Italia. Valutiamo con te la parte tecnica del progetto.';


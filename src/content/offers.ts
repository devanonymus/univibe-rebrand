import {portfolio} from './catalog';
export type Example = {
  headline:string;
  lead:string;
  example:string;
  steps:[string,string][];
};
export const serviceExamples:Record<string, Example> = {
 'soluzioni/digital-engineering':{
   headline:'Dal sito al gestionale, senza riscrivere gli ordini.',
   lead:'Realizziamo software gestionali, applicazioni web e mobile, CRM ed ERP. Integriamo i sistemi esistenti e automatizziamo le attività ripetitive anche con l’AI.',
   example:'Un rivenditore riceve ordini via email e li ricopia nel gestionale.',
   steps:[
     ['Ordine online','Il rivenditore accede al suo listino, seleziona i prodotti e indica quantità e indirizzo di consegna.'],
     ['Verifica disponibilità','Il portale consulta il magazzino. Se un articolo manca, il commerciale può proporre una consegna parziale.'],
     ['Conferma','L’ordine approvato passa al gestionale. Il cliente ritrova il riepilogo nell’area riservata.']
   ]
 },
 'soluzioni/siti-web-e-commerce':{
  headline:'Dal catalogo online al primo ordine.',
  lead:'Progettiamo siti, portali ed e-commerce per aziende, enti e professionisti. Seguiamo anche il restyling, la visibilità sui motori di ricerca e la gestione tecnica.',
  example:'Un produttore vuole vendere sia ai privati sia ai rivenditori.',
  steps:[
    ['Catalogo','Organizziamo prodotti, varianti e schede tecniche. Il cliente trova le informazioni utili prima di scegliere.'],
    ['Listini','I rivenditori accedono alla propria area con i prezzi concordati. I privati acquistano direttamente dal negozio online.'],
    ['Gestione ordini','Colleghiamo il negozio ai sistemi aziendali per aggiornare le disponibilità e inoltrare gli ordini.']
  ]
 },
 'soluzioni/growth-strategy':{
  headline:'Quale canale di vendita conviene sviluppare?',
  lead:'Analizziamo il modello di business e i mercati in cui operi. Costruiamo un piano commerciale con obiettivi e indicatori per imprese e startup.',
  example:'Una startup deve decidere se vendere online o tramite distributori.',
  steps:[
    ['Analisi del mercato','Confrontiamo domanda, concorrenti, margini e costi di acquisizione per ciascun canale.'],
    ['Piano di vendita','Scegliamo un segmento di clienti e definiamo offerta, attività commerciali e responsabilità.'],
    ['Verifica','Confrontiamo contatti, offerte, vendite e margini con gli obiettivi e aggiorniamo il piano.']
  ]
 },
 'soluzioni/formazione-professionale':{
  headline:'Imparare sul lavoro, con gli strumenti di ogni giorno.',
  lead:'Formiamo il personale su informatica, sicurezza, privacy e AI. Per chi organizza corsi, realizziamo anche piattaforme e-learning.',
  example:'Un’impresa introduce un nuovo CRM in tutte le sedi.',
  steps:[
    ['Competenze','Confrontiamo le attività di chi riceve una richiesta con quelle di chi prepara le offerte. Definiamo percorsi diversi per i due ruoli.'],
    ['Esercitazione','Usiamo un caso simulato per registrare il contatto, assegnarlo a un collega e programmare una chiamata.'],
    ['Valutazione','Ogni partecipante prova il flusso in autonomia. Raccogliamo le difficoltà e prepariamo i materiali da consultare in seguito.']
  ]
 },
 'soluzioni/marketing-comunicazione':{
   headline:'Quali campagne portano clienti?',
   lead:'Studiamo il mercato e il posizionamento del tuo brand. Curiamo grafica, social, foto e video e seguiamo le campagne su Meta e Google Ads, dalla prima richiesta alla vendita.',
   example:'Uno showroom riceve molti contatti, ma pochi appuntamenti.',
   steps:[
    ['Offerta','Creiamo una pagina dedicata alla visita in showroom, con progetti, indirizzo e una richiesta di appuntamento.'],
    ['Presa in carico','Ogni richiesta entra nel CRM con un referente e una data per richiamare la persona interessata.'],
    ['Vendite','Confrontiamo visite, preventivi e ordini per canale, tenendo conto dei consensi disponibili.']
   ]
 },
 'soluzioni/ai-automation':{
   headline:'Meno tempo a smistare richieste.',
   lead:'Individuiamo le operazioni ripetitive e sviluppiamo automazioni che lavorano con i tuoi dati. Decidi quali passaggi richiedono la conferma di una persona.',
   example:'L’ufficio commerciale legge decine di richieste di preventivo ogni mattina.',
   steps:[
    ['Lettura','L’assistente estrae codice prodotto, quantità e scadenza dalle richieste autorizzate.'],
    ['Controllo','Le informazioni incerte rimangono evidenziate. Un operatore verifica il documento originale.'],
    ['Risposta','Il commerciale riceve una bozza con le domande ancora aperte e decide cosa inviare al cliente.']
   ]
 },
 'soluzioni/it-infrastructure':{
   headline:'Apri una nuova sede con la rete già pronta.',
   lead:'Progettiamo connessioni, Wi-Fi, accessi e backup per uffici, negozi e sedi distribuite. Pianifichiamo gli interventi intorno agli orari di lavoro.',
   example:'Un’impresa deve collegare un secondo punto vendita.',
   steps:[
    ['Sopralluogo','Mappiamo postazioni, copertura e servizi necessari per lavorare dal giorno di apertura.'],
    ['Configurazione','Separiamo la rete ospiti da quella operativa e definiamo gli accessi per chi lavora nelle due sedi.'],
    ['Collaudo','Verifichiamo copertura e accesso ai servizi, proviamo il ripristino e consegniamo la documentazione.']
   ]
 },
 'soluzioni/privacy-governance':{
   headline:'Sai dove finiscono i dati dei tuoi clienti?',
   lead:'Seguiamo il percorso delle informazioni, dal primo modulo ai sistemi aziendali. Aiutiamo le persone a capire quali dati utilizzare e con chi condividerli.',
   example:'Un’azienda vuole introdurre un CRM per più reparti.',
   steps:[
    ['Mappatura','Ricostruiamo quali dati arrivano dal sito, chi li riceve e in quali strumenti vengono copiati.'],
    ['Ruoli','Con i responsabili definiamo quali informazioni servono a vendite, assistenza e amministrazione.'],
    ['Procedure','Prepariamo istruzioni per la gestione degli accessi e delle richieste dei clienti. Concordiamo quando riesaminarle.']
   ]
 },
 'soluzioni/seo-sem':{
   headline:'Fatti trovare da chi cerca i tuoi servizi.',
   lead:'Studiamo le ricerche delle persone e costruiamo pagine e campagne che aiutano a scegliere un servizio e chiedere un preventivo.',
   example:'Un’impresa di serramenti vuole ricevere richieste nella sua zona.',
   steps:[
    ['Ricerche','Distinguiamo chi cerca una riparazione da chi vuole sostituire tutti gli infissi.'],
    ['Pagine dedicate','Per ciascun intervento mostriamo materiali, zona servita e informazioni utili per un preventivo.'],
    ['Riscontri','Confrontiamo richieste pertinenti e sopralluoghi fissati per capire quali pagine migliorare.']
   ]
 },
 'soluzioni/it-consulting':{
   headline:'Conviene aggiornare il gestionale o cambiarlo?',
   lead:'Valutiamo i sistemi in uso, le alternative e i costi di passaggio. Ti affianchiamo nelle decisioni tecniche e nel confronto con i fornitori.',
   example:'Il gestionale attuale rallenta l’evasione degli ordini.',
   steps:[
    ['Analisi','Seguiamo un ordine, annotiamo i passaggi manuali e individuiamo dove si accumulano le attese.'],
    ['Confronto','Confrontiamo integrazione e sostituzione considerando migrazione, licenze, formazione e assistenza.'],
    ['Piano','Definiamo un primo test, i criteri per valutarlo e le condizioni per procedere con la migrazione.']
   ]
 }
};

const actions:Record<string,[string,string]>={
 'serravia':['Richiedi una presentazione','Come segui oggi le tue trattative?'],
 'salon-pro':['Parla con noi di Salon Pro','Come organizzi la giornata in salone?'],
 'dimora':['Parliamo di Dimora','Lavori nel settore della casa?'],
 'nfc':['Richiedi una soluzione NFC','Cosa vuoi condividere con i clienti?']
};
export const showcase:Record<string,{art?:string;lead:string;action:string;question:string}> = {
 ...Object.fromEntries(portfolio.map(p=>[p.slug,{art:p.art,lead:p.description,action:actions[p.art][0],question:actions[p.art][1]}])),
 'prodotti/uviq':{art:'uviq',lead:'Stiamo sviluppando un ambiente di lavoro per coordinare analisi di mercato, strategia e produzione di contenuti con agenti AI.',action:'Chiedi informazioni su UVIQ',question:'Vuoi conoscere il progetto UVIQ?'},
 'prodotti/planvibe':{lead:'Un progetto dedicato alla pianificazione aziendale. Stiamo definendo le esigenze a cui dare priorità.',action:'Parliamo di Planvibe',question:'Come pianifichi le attività del team?'},
};

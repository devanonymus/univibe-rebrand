import type {ContentPage} from './site';

export const guides:ContentPage[]=[
 {slug:'insights/costo-software-su-misura',title:'Quanto costa un software su misura?',eyebrow:'Guida / Sviluppo software',kind:'article',category:'Digital transformation',date:'2026-12-14',
 description:'Come confrontare due preventivi per un gestionale, stimare il lavoro manuale e distinguere sviluppo, integrazioni, migrazione e assistenza.',
 sections:[
  {title:'Parti da un ordine reale',text:'Un preventivo per “un gestionale ordini” può coprire lavori molto diversi. Un rivenditore potrebbe aver bisogno di un modulo che produce un PDF. Un altro può richiedere listini per cliente, disponibilità aggiornata dal magazzino e invio automatico delle righe al gestionale. Per confrontare le offerte, chiedi di descrivere lo stesso ordine, dal primo inserimento alla consegna parziale.'},
  {title:'Quali voci incidono sul prezzo?',text:'Separa il lavoro da fare una volta dai costi che tornano ogni mese. Chiedi come verranno gestiti i casi anomali, chi eseguirà le prove e cosa succederà ai dati se cambi fornitore.',items:['Analisi e prototipo delle schermate usate ogni giorno.','Sviluppo dei flussi, permessi e gestione delle eccezioni.','Collegamento ai sistemi esistenti, pulizia degli archivi e importazione di prova.','Collaudo, formazione, avvio e correzioni incluse.','Canoni per infrastruttura, licenze, manutenzione e assistenza.']},
  {title:'Un esempio per stimare il tempo recuperabile',text:'Immagina che ogni mese arrivino 300 ordini. Se copiarli richiede 6 minuti ciascuno, oggi servono 30 ore. Se il nuovo flusso richiede ancora 2 minuti di controllo per ordine, rimangono 10 ore. Le 20 ore di differenza indicano tempo potenzialmente disponibile per altro lavoro. Prima di attribuirgli un valore economico, misura anche le correzioni e il tempo di supervisione.'},
  {title:'Confronta le offerte sullo stesso periodo',text:'Per il primo anno somma sviluppo, avvio, dodici canoni mensili ed eventuali interventi esclusi. Per il secondo ripeti il calcolo togliendo i costi iniziali. Controlla se il canone varia per utente, ordine o spazio utilizzato. Un’offerta con un avvio più economico può costare di più quando aumentano i volumi.'},
  {title:'Cosa inviare per ricevere un preventivo',text:'Prepara un ordine di esempio con dati fittizi, indica i programmi da collegare e quante persone li usano. Aggiungi una regola di accettazione concreta, per esempio che un secondo invio dello stesso ordine non generi un duplicato. Il fornitore potrà indicare cosa include la prima versione e cosa può aspettare.'}
 ],related:['soluzioni/digital-engineering','soluzioni/it-consulting','insights/trasformazione-digitale-processi']},
 {slug:'insights/ecommerce-b2b-gestionale',title:'Come collegare e-commerce B2B e gestionale',eyebrow:'Guida / E-commerce',kind:'article',category:'Digital transformation',date:'2026-12-14',
 description:'Listini riservati, magazzino e ordini online. Una prova pratica per verificare il collegamento tra un portale B2B e il gestionale aziendale.',
 sections:[
  {title:'Decidi chi aggiorna ogni dato',text:'Se un commerciale cambia lo sconto di un rivenditore nel gestionale e il sito mantiene un vecchio listino, il primo ordine parte già con un errore. Per ogni dato indica quale programma lo può modificare, ogni quanto viene aggiornato e cosa deve vedere il cliente se il collegamento si interrompe.',items:['Il gestionale può fornire anagrafiche, codici articolo, sconti e giacenze.','Il sito raccoglie quantità, riferimenti del cliente e indirizzo di consegna.','Il magazzino restituisce le quantità confermate ed eventuali spedizioni parziali.']},
  {title:'Verifica listini e unità di vendita',text:'Prepara due profili di prova con condizioni diverse e un prodotto venduto in confezioni da sei. Controlla che il prezzo mostrato nel carrello e quello registrato nel gestionale corrispondano per ogni profilo. Prova anche a cambiare utente sullo stesso dispositivo per escludere che riappaia il listino precedente.'},
  {title:'Simula due ordini sullo stesso articolo',text:'Lascia in magazzino una confezione e prova a ordinarla da due account. Decidi in anticipo se il secondo cliente dovrà attendere, scegliere una consegna parziale oppure ricevere una proposta alternativa. Verifica che la mail di conferma comunichi esattamente quella decisione.'},
  {title:'Prepara la gestione delle interruzioni',text:'Se il gestionale non risponde, conserva il riferimento univoco dell’ordine e rendi visibile lo stato in attesa. Quando il collegamento riparte, usa lo stesso identificativo e verifica che nel gestionale esista un solo ordine. Prima di aprire il portale, assegna a una persona il controllo degli invii rimasti in sospeso.'}
 ],related:['soluzioni/siti-web-e-commerce','soluzioni/digital-engineering','settori/retail-commercio']}
];
type Entry=[string,string,string,string];
export const advice:Record<string,Entry>={

 "soluzioni/server-e-reti": [
  "Quale altro aspetto valutare?",
  "Le prestazioni dipendono anche dal collegamento fra postazioni, sedi e archivi.",
  "soluzioni/reti-aziendali",
  "Progettazione della rete"
 ],
 "soluzioni/sistemi-hardware": [
  "Quale altro aspetto valutare?",
  "Prima di ordinare i dispositivi verifica i requisiti della rete e degli archivi condivisi.",
  "soluzioni/server-e-reti",
  "Server e archivi condivisi"
 ],
 "soluzioni/reti-aziendali": [
  "Quale altro aspetto valutare?",
  "Una connessione affidabile richiede server dimensionati per il numero di persone che lavorano insieme.",
  "soluzioni/server-e-reti",
  "Server e collegamenti"
 ],
 "soluzioni/virtualizzazione": [
  "Quale altro aspetto valutare?",
  "Ogni ambiente virtuale ha bisogno di copie indipendenti e tempi di ripristino verificati.",
  "soluzioni/backup-disaster-recovery",
  "Protezione degli ambienti virtuali"
 ],
 "soluzioni/business-continuity": [
  "Quale altro aspetto valutare?",
  "Una procedura alternativa funziona solo se il recupero dei dati è stato provato.",
  "soluzioni/backup-disaster-recovery",
  "Ripristino dei sistemi"
 ],
 "soluzioni/backup-disaster-recovery": [
  "Quale altro aspetto valutare?",
  "Decidi chi continuerà a gestire le richieste mentre vengono ripristinati dati e applicazioni.",
  "soluzioni/business-continuity",
  "Continuità operativa"
 ],
 "soluzioni/analisi-processi": [
  "Quale altro aspetto valutare?",
  "Una volta individuati i passaggi lenti, occorre decidere chi prende in carico le eccezioni.",
  "soluzioni/modelli-organizzativi",
  "Ruoli e responsabilità"
 ],
 "soluzioni/modelli-organizzativi": [
  "Quale altro aspetto valutare?",
  "Prima di modificare i ruoli verifica i passaggi che avvengono davvero fra i reparti.",
  "soluzioni/analisi-processi",
  "Analisi dei processi"
 ],
 "soluzioni/fabbisogni-innovazione": [
  "Quale altro aspetto valutare?",
  "Trasforma le priorità emerse in specifiche da condividere con i fornitori.",
  "soluzioni/sviluppo-progetti",
  "Progettazione tecnica"
 ],
 "soluzioni/sviluppo-progetti": [
  "Quale altro aspetto valutare?",
  "Concorda i criteri di verifica delle consegne prima di avviare i lavori.",
  "soluzioni/audit-progetti",
  "Verifica dei risultati"
 ],
 "soluzioni/audit-progetti": [
  "Quale altro aspetto valutare?",
  "Il collaudo ha più valore se le prove riproducono il lavoro dei reparti coinvolti.",
  "soluzioni/analisi-processi",
  "Mappa dei processi"
 ]
,
 'soluzioni/digital-engineering':['Come si stima il costo di un gestionale?','Indica utenti, volumi, dati da importare e programmi da collegare. Per un ordine online, ad esempio, ci serve sapere chi può cambiare il prezzo e cosa fare se manca un articolo. Nel preventivo distinguiamo sviluppo iniziale, avvio e assistenza.','insights/costo-software-su-misura','Confronta i costi di sviluppo'],
 'soluzioni/siti-web-e-commerce':['Ti serve un catalogo o un negozio online?','Se il prezzo dipende da misure e personalizzazioni, può bastare un catalogo con richiesta di offerta. Quando i rivenditori riordinano prodotti standard, un’area B2B con listini riservati può ridurre le email e i reinserimenti.','insights/ecommerce-b2b-gestionale','Come collegare ordini e magazzino'],
 'soluzioni/marketing-comunicazione':['Quali contatti arrivano davvero a un preventivo?','Per ogni campagna distinguiamo chi ha compilato il modulo, chi è stato ricontattato e chi ha ricevuto una proposta. Se le richieste sono numerose ma fuori zona, rivediamo prima la località e il messaggio dell’annuncio.','prodotti/serravia','Segui le richieste con Serravia CRM'],
 'soluzioni/it-infrastructure':['Che cosa controllare prima di cambiare rete?','Indica le sedi, il numero di dispositivi e dove si interrompe il lavoro. Una videoconferenza che si blocca in un solo locale richiede verifiche diverse da un rallentamento che coinvolge tutte le postazioni.','soluzioni/privacy-governance','Protezione dei dati e continuità operativa'],
 'soluzioni/privacy-governance':['Da quale processo partire per una verifica privacy?','Scegli un flusso, per esempio i contatti che arrivano dal sito. Elenca chi li riceve, i programmi in cui vengono copiati e chi decide quando cancellarli. Per la prima analisi bastano esempi fittizi e una descrizione dei ruoli.','soluzioni/it-infrastructure','Reti, infrastrutture e backup'],
 'soluzioni/growth-strategy':['Come capire dove si fermano le vendite?','Confronta le proposte inviate nello stesso periodo, tenendo separate le trattative ancora aperte. Se molte offerte restano senza risposta, verifica chi richiama il cliente e dopo quanti giorni prima di aumentare il budget pubblicitario.','insights/crm-relazioni-commerciali','Organizza le fasi delle trattative'],
 'soluzioni/formazione-professionale':['Come verificare che un corso sia utile al team?','Porta un’attività che il gruppo svolge ogni settimana. Nel caso di un corso sull’AI, può essere la sintesi di una richiesta con dati fittizi. A fine corso i partecipanti ripetono il compito e spiegano come hanno controllato il risultato.','insights/ai-progetto-pilota','Valuta un progetto pilota di AI'],
 'soluzioni/seo-sem':['Come distinguere visite e richieste commerciali?','Confrontiamo le ricerche che portano alla pagina, le richieste ricevute e quelle che diventano preventivi. Per un servizio locale separiamo ad esempio le ricerche di un fornitore in zona dalle ricerche di lavoro o formazione.','soluzioni/marketing-comunicazione','Pianifica le campagne pubblicitarie'],
 'soluzioni/ai-automation':['Quale processo conviene automatizzare?','Scegli un compito ripetitivo con un risultato controllabile. Per classificare le richieste in arrivo, prepara esempi anonimizzati e verifica quante assegnazioni richiedono l’intervento di un operatore.','insights/ai-progetto-pilota','Imposta una prova con il team'],
 'soluzioni/it-consulting':['Quando conviene mantenere il software attuale?','Se il problema è il doppio inserimento degli ordini, verifichiamo se il sistema consente uno scambio di dati affidabile. Confrontiamo il costo del collegamento con licenze, migrazione e formazione necessarie per un cambio completo.','insights/costo-software-su-misura','Le voci di costo di un progetto software']
};

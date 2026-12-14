# Pubblicazione su Hosting Linux

## Generazione

Usare Node 24 su macOS o Linux. Dalla radice del repository eseguire `npm ci`, poi `node --import tsx scripts/build-aruba.mjs`. La cartella indicata come output contiene soltanto i file da servire. Il comando produce pagine statiche, regole Apache e il gestore PHP dei ticket. Il modulo preventivo apre la posta del visitatore. Per creare l’archivio dalla cartella di output eseguire `zip -r ../Univibe_Aruba_Ticket.zip .`, includendo entrambi i file .htaccess.

## Prima del passaggio

1. Nel pannello di univibegroup.it verificare IP del servizio Linux, versione PHP (test effettuati con 8.3), funzione mail abilitata e certificato per www. Salvare i record DNS attuali di www e del dominio principale.
2. Esportare i file già presenti, inclusi quelli nascosti, in un backup locale. Conservare separatamente eventuali database. Evitare archivi di backup scaricabili via web. Se esiste già un sito o vi sono regole personalizzate, verificare i conflitti prima di sostituire i file.
3. Caricare il contenuto dell’output nella radice di pubblicazione del solo dominio univibegroup.it. Verificare che index.html e .htaccess siano nella radice e che api/private/.htaccess sia presente. Rimuovere eventuali ZIP di trasferimento dallo spazio pubblico.
4. Su Mac eseguire `bash aruba/verifica.sh IP_ARUBA` sostituendo IP_ARUBA con l’IPv4 dell’hosting. Lo script controlla l’host di destinazione con HTTPS, senza modificare il DNS o inviare messaggi. Se il certificato manca o viene mostrato codice PHP, fermarsi e correggere la configurazione sul server.

## Ticket

Il pulsante Apri ticket è disponibile anche nella pagina dei contatti. Il modulo preventivo rimane separato. Il canale WhatsApp apre una bozza per +39 350 905 2874. Il cliente deve premere Invia. Le email dirette usano PHP mail con mittente e destinatario info@univibegroup.it. La risposta va al cliente tramite Reply-To. Verificare che Aruba consenta l’invio e che la casella sia attiva.

Il codice UV compare nell’oggetto della mail o nel testo WhatsApp. I ticket vengono gestiti nella casella email o su WhatsApp. Nessun database separato. Il server accetta solo richieste dal dominio Univibe. La cartella api/private deve essere scrivibile da PHP e inaccessibile dal web. Il file tickets.php contiene contatori e impronte per limitare duplicati e abusi. Non sovrascriverlo durante gli aggiornamenti.

Il controllo GET su /api/ticket.php verifica l’esecuzione di PHP. Per provare la consegna serve un invio autorizzato dal sito e una verifica nella posta Univibe, inclusa la cartella spam. Se il server non conferma, il cliente può usare la propria app di posta o WhatsApp con lo stesso codice. Se è stata installata una vecchia versione, rimuovere i precedenti file dell’assistente e le sue credenziali dallo spazio pubblico, dopo il backup.

## Passaggio e ripristino

Solo dopo i controlli, sostituire il puntamento di www verso Railway con quello fornito per lo spazio Linux da Aruba. Verificare anche la destinazione del dominio senza www, senza modificare posta, record di verifica o nameserver. Evitare il ripristino globale dei DNS. Controllare il passaggio a HTTPS dal pannello Aruba. Ripetere `bash aruba/verifica.sh` senza parametri e provare il sito anche da smartphone. In caso di errore ripristinare il puntamento precedente se ancora funzionante e recuperare i file dal backup locale. Verificare separatamente la disponibilità del servizio precedente prima del cambio.

## Aggiornamento bandi

Le schede si trovano in `src/content/bandi.ts`. Prima di cambiare stato o data, consultare le fonti ufficiali e distinguere gli avvisi per gli intermediari dagli sportelli per le imprese. Il campo `reviewDate` indica la data dell’ultima revisione completa. I primi sette elementi compaiono nella colonna in evidenza. Le schede vengono pubblicate come pagine statiche. Per aggiornare il sito eseguire i test, rigenerare il pacchetto, verificare la sitemap e caricare la nuova versione. Se cambia il numero di URL indicizzabili aggiornare il controllo in `aruba/verifica.sh`.

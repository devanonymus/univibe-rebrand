# Pubblicazione su Hosting Linux

## Generazione

Usare Node 24 su macOS o Linux. Dalla radice del repository eseguire `npm ci`, poi `node --import tsx scripts/build-aruba.mjs`. La cartella indicata come output contiene soltanto i file da servire. Il comando produce pagine statiche, regole Apache e il gestore PHP di UVI. Il modulo preventivo apre la posta del visitatore. Per creare l’archivio dalla cartella di output eseguire `zip -r ../Univibe_Aruba.zip .`, includendo entrambi i file .htaccess.

## Prima del passaggio

1. Nel pannello di univibegroup.it verificare IP del servizio Linux, versione PHP (test effettuati con 8.3), supporto cURL e certificato per www. Salvare i record DNS attuali di www e del dominio principale.
2. Esportare i file già presenti, inclusi quelli nascosti, in un backup locale. Conservare separatamente eventuali database. Evitare archivi di backup scaricabili via web. Se esiste già un sito o vi sono regole personalizzate, verificare i conflitti prima di sostituire i file.
3. Caricare il contenuto dell’output nella radice di pubblicazione del solo dominio univibegroup.it. Verificare che index.html e .htaccess siano nella radice e che api/private/.htaccess sia presente. Rimuovere eventuali ZIP di trasferimento dallo spazio pubblico.
4. Su Mac eseguire `bash aruba/verifica.sh IP_ARUBA` sostituendo IP_ARUBA con l’IPv4 dell’hosting. Lo script controlla l’host di destinazione con HTTPS, senza modificare il DNS o inviare messaggi. Se il certificato manca o viene mostrato codice PHP, fermarsi e correggere la configurazione sul server.

## UVI

Preferire una variabile server OPENAI_API_KEY dedicata. Se non è disponibile, solo dopo aver verificato l'esecuzione di PHP e il blocco HTTP della cartella privata, creare sul server api/private/config.php con il contenuto seguente, inserendo la chiave soltanto sul server.

```php
<?php
if (!defined('UNIVIBE_API')) { http_response_code(404); exit; }
return 'INSERIRE_LA_CHIAVE_SUL_SERVER';
```

Tenere il file fuori da Git, dai pacchetti di distribuzione e dalle cartelle condivise. Il processo PHP deve poter scrivere il contatore in api/private. Non allargare i permessi a tutti. Senza configurazione la guida resta consultabile. Il controllo ready indica la configurazione locale e non verifica saldo, validità della chiave o connettività verso OpenAI. Il contatore limita le richieste a 6 per IP e 18 totali al minuto. Verificare il budget del progetto API prima di abilitare la chat.

## Passaggio e ripristino

Solo dopo i controlli, sostituire il puntamento di www verso Railway con quello fornito per lo spazio Linux da Aruba. Verificare anche la destinazione del dominio senza www, senza modificare posta, record di verifica o nameserver. Evitare il ripristino globale dei DNS. Controllare il passaggio a HTTPS dal pannello Aruba. Ripetere `bash aruba/verifica.sh` senza parametri e provare il sito anche da smartphone. In caso di errore ripristinare il puntamento precedente se ancora funzionante e recuperare i file dal backup locale. Verificare separatamente la disponibilità del servizio precedente prima del cambio.

## Aggiornamento bandi

Le schede si trovano in `src/content/bandi.ts`. Prima di cambiare stato o data, consultare le fonti ufficiali e distinguere gli avvisi per gli intermediari dagli sportelli per le imprese. Il campo `reviewDate` indica la data dell’ultima revisione completa. I primi sette elementi compaiono nella colonna in evidenza. Le schede vengono pubblicate come pagine statiche. Per aggiornare il sito eseguire i test, rigenerare il pacchetto, verificare la sitemap e caricare la nuova versione. Se cambia il numero di URL indicizzabili aggiornare il controllo in `aruba/verifica.sh`.

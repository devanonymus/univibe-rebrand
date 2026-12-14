# Univibe Group

Sito aziendale in Next.js. Per lo sviluppo locale con Node 24, eseguire `npm ci` e `npm run dev`. Per i controlli usare `npm run typecheck` e `npm test`.

## Ticket

Per la distribuzione PHP seguire [la guida Aruba](aruba/README.md). In sviluppo senza PHP i ticket passano dalla posta del dispositivo o da WhatsApp.

## Pubblicazione

Railway segue il ramo `main`. Il file `railway.toml` configura Railpack, la build standalone, l’avvio sulla porta assegnata e il controllo su `/api/health`. La configurazione di produzione abilita l’indicizzazione. Negli altri ambienti l'indicizzazione è disattivata per impostazione predefinita.

Dopo il rilascio verificare homepage, contatti, `robots.txt`, `sitemap.xml` e la proprietà `indexable` nella risposta di `/api/health`. Le credenziali vanno configurate nell’ambiente del servizio e tenute fuori dal repository.

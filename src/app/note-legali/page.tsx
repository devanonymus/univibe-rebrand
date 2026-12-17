import Link from 'next/link';
import {Plus} from 'lucide-react';
import {Breadcrumbs, Eyebrow} from '@/components/ui';
import {site} from '@/lib/config';
import {seoMetadata} from '@/lib/seo';
import styles from './legal.module.css';

export const metadata = seoMetadata({
  slug: 'note-legali',
  title: 'Note legali',
  description: 'Dati societari e contatti di Univibe Group S.r.l.s., informazioni sulla privacy e sui cookie.',
});

export default function LegalPage() {
  return (
    <section className={`container ${styles.legal}`}>
      <Breadcrumbs items={[{label: 'Note legali'}]} />
      <Eyebrow>Univibe Group</Eyebrow>
      <h1>Note legali</h1>
      <p>Il sito www.univibegroup.it è gestito da Univibe Group S.r.l.s.</p>
      <details>
        <summary>Dati societari <Plus aria-hidden="true" size={22} /></summary>
        <dl>
          <div><dt>Denominazione</dt><dd>Univibe Group S.r.l.s.</dd></div>
          <div><dt>Sede legale</dt><dd>Via Foggia 9, 74012 Crispiano (TA)</dd></div>
          <div><dt>Codice fiscale e partita IVA</dt><dd>03473490732</dd></div>
          <div><dt>Registro delle Imprese</dt><dd>Brindisi-Taranto</dd></div>
          <div><dt>REA</dt><dd>TA 259508</dd></div>
          <div data-nosnippet=""><dt>Capitale sociale</dt><dd>300,00 €</dd></div>
          <div><dt>PEC</dt><dd><a href="mailto:univibegroupsrls@pec.it">univibegroupsrls@pec.it</a></dd></div>
        </dl>
      </details>
      <h2>Contatti</h2>
      <p>Puoi scriverci a <a href={`mailto:${site.email}`}>{site.email}</a> o chiamarci al <a href={site.phoneHref}>{site.phone}</a>.</p>
      <h2>Privacy e cookie</h2>
      <p>Consulta l’<Link href="/privacy-policy">informativa sulla privacy</Link> e l’<Link href="/cookie-policy">informativa sui cookie</Link>.</p>
    </section>
  );
}

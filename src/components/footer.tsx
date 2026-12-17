import {ArrowUpRight} from 'lucide-react';
import Link from 'next/link';
import {Brand} from './ui';
import {Preferences} from './preferences';
import {divisions} from '@/content/site';
import {site} from '@/lib/config';
export function Footer(){return <footer className="footer"><div className="container"><div className="footer-top"><div><Link className="brand" href="/" aria-label="Univibe Group, homepage"><Brand/></Link><p>Tecnologia, innovazione<br/>e sviluppo aziendale.</p></div><div><h2>Univibe</h2>{[['Bandi e incentivi','/bandi'],['Il gruppo','/azienda'],['Il metodo','/metodo'],['Ecosistema','/ecosistema'],['Settori','/settori'],['Prodotti','/prodotti'],['Insights','/insights'],['Carriere','/carriere']].map(([t,h])=><Link key={h} href={h}>{t}</Link>)}</div><div><h2>Servizi</h2>{divisions.map(d=><Link key={d.slug} href={`/soluzioni/${d.slug}`}>{d.short}</Link>)}<Link href="/soluzioni/server-e-reti">Server e reti</Link><Link href="/soluzioni/sistemi-hardware">Sistemi hardware</Link><Link href="/soluzioni/analisi-processi">Consulenza organizzativa</Link></div><div><h2>Contatti</h2><p>Taranto, Puglia</p><a href={`mailto:${site.email}`}>{site.email}</a><a href={site.phoneHref}>{site.phone}</a><Link href="/contatti">Richiedi una consulenza <ArrowUpRight size={14} aria-hidden="true" className="inline"/></Link><Link href="/partnership">Proponi una collaborazione <ArrowUpRight size={14} aria-hidden="true" className="inline"/></Link></div></div>
 <div className="footer-bottom">
  <span className="footer-identity">
   <span>© {new Date().getFullYear()} Univibe Group S.r.l.s.</span>
   <span>P. IVA 03473490732</span>
   <span>REA TA 259508</span>
  </span>
  <div>
   <Link href="/note-legali" id="dati-societari">Note legali</Link>
   <Link href="/privacy-policy">Privacy</Link>
   <Link href="/cookie-policy">Cookie</Link>
   <Preferences/>
  </div>
 </div>
</div></footer>}

'use client';
import {useState} from 'react';
import {Search,ArrowUpRight} from 'lucide-react';
import Link from 'next/link';
import {grants,reviewDate} from '@/content/bandi';
const clean=(s:string)=>s.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g,'');
export function GrantList(){
 const [area,select]=useState('Tutti'),[query,search]=useState(''),[state,filter]=useState('Tutti');
 const rows=grants.filter(g=>(area==='Tutti'||g.area===area)&&(state==='Tutti'||state===g.state)&&query.split(/\s+/).every(q=>clean(g.name+g.brief+g.area).includes(clean(q))));
 function reset(){select('Tutti');search('');filter('Tutti')}
 return <section className="container grant-index" id="elenco">
 <div className="grant-heading"><h2>Trova una misura</h2><p>Ultima verifica · {reviewDate}</p></div>
 <div className="grant-tools">
 <label><Search size={20} aria-hidden="true"/><input type="search" aria-label="Cerca un bando" placeholder="Cerca per nome o progetto" value={query} onChange={e=>search(e.target.value)}/></label>
 <select aria-label="Ambito del bando" value={area} onChange={e=>select(e.target.value)}><option value="Tutti">Tutti i territori</option>{['Taranto','Puglia','Mezzogiorno','Italia'].map(t=><option key={t}>{t}</option>)}</select>
 <select aria-label="Stato del bando" value={state} onChange={e=>filter(e.target.value)}><option value="Tutti">Tutti gli stati</option>{[...new Set(grants.map(g=>g.state))].map(s=><option key={s}>{s}</option>)}</select>
 </div>
 <div className="grant-counter"><span role="status">{rows.length} {rows.length===1?'misura':'misure'} su {grants.length}</span>{(area!=='Tutti'||state!=='Tutti'||query)&&<button onClick={reset}>Azzera filtri</button>}</div>
 {!rows.length&&<p className="grant-empty">Nessun risultato. Prova a cercare solo una parola o ad ampliare il territorio.</p>}
 {rows.map(g=><Link className="grant-result" key={g.slug} href={'/bandi/'+g.slug} prefetch={false}>
 <span>{g.area}</span><div><h3>{g.name}</h3><p>{g.brief}</p></div>
 <span data-state={g.state} className="fund-state">{g.state}</span><ArrowUpRight size={22} aria-hidden="true"/>
 </Link>)}
 <p className="grant-disclaimer">Il territorio indica l’ambito della misura. Per un progetto a Taranto consulta anche le opportunità regionali e nazionali. Gli stati si riferiscono alla data di verifica. Prima di assumere impegni di spesa, controlla il testo dell’avviso e le comunicazioni dell’ente.</p>
 </section>
}

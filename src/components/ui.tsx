import Image from 'next/image';
import Link from 'next/link';
import {ArrowUpRight,ArrowRight} from 'lucide-react';
export function Arrow({up=false}:{up?:boolean}){return up?<ArrowUpRight aria-hidden="true" size={21}/>:<ArrowRight aria-hidden="true" size={21}/>}
export function Action({href,children,variant='primary'}:{href:string;children:React.ReactNode;variant?:'primary'|'light'|'text'|'outline'}){return <Link className={`action action-${variant}`} href={href}>{children}<Arrow/></Link>}
export function Eyebrow({children}:{children:React.ReactNode}){return <p className="eyebrow"><span aria-hidden="true"/>{children}</p>}
export function Brand(){return <Image className="brand-logo" alt="Univibe Group" src="/images/univibe.webp" width={2048} height={682} unoptimized loading="eager"/>}
export function Breadcrumbs({items}:{items:{label:string;href?:string}[]}){return <nav aria-label="Percorso" className="breadcrumbs"><Link href="/">Home</Link>{items.map((i,n)=><span key={n}><span aria-hidden="true">/</span>{i.href?<Link href={i.href}>{i.label}</Link>:<span aria-current="page">{i.label}</span>}</span>)}</nav>}
export function ContactBand(){return <section className="contact-band" id="contatti"><div className="container"><Eyebrow>Contatti</Eyebrow><div className="contact-band-row"><h2>Parliamo del tuo progetto.</h2><Action href="/contatti" variant="light">Richiedi una consulenza</Action></div></div></section>}

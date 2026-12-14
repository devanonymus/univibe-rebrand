'use client';
import {grantsTitle,grants} from '@/content/bandi';
import Link from 'next/link';
import {useEffect,useRef,useState} from 'react';
import {ArrowUpRight,CheckCircle2} from 'lucide-react';
import {readCampaign} from '@/lib/campaign';
import {pages,divisions,portfolio} from '@/content/site';
import {matchesPromo,promoLabel,promoMessage} from '@/lib/promotion';
import {initialRequest} from '@/lib/initial-request';
import {emailDraft,requestTypes,validateLead} from '@/lib/contact';
import {consentAllowsAnalytics,track} from './preferences';
const interests=[{title:grantsTitle},...grants.map(g=>({title:g.name})),...divisions,...portfolio,...pages.filter(p=>
 (p.kind==='service'&&!divisions.some(d=>'soluzioni/'+d.slug===p.slug))||
 (p.kind==='product'&&!portfolio.some(d=>d.slug===p.slug))
)];
export function ContactForm({ready}:{ready:boolean}){
 const form=useRef<HTMLFormElement>(null),started=useRef(0);const [errors,setErrors]=useState<Record<string,string>>({}),[status,setStatus]=useState(''),[pending,setPending]=useState(false),[interest,setInterest]=useState(''),[type,setType]=useState('Consulenza');
 const [promotion,setPromotion]=useState<string|undefined>();
 const [editing,setEditing]=useState(false);
 const discounted=matchesPromo(promotion,type,interest);
 useEffect(()=>{started.current=Date.now();const choice=initialRequest(location.search);setInterest(choice.interest);setType(choice.type);setPromotion(choice.promotion);const message=form.current?.querySelector('textarea');if(message&&!message.value)message.value=promoMessage(location.search)},[]);
 const compact=discounted&&!editing;
 function updateChoice(nextType:string,nextInterest:string){
   const el=form.current?.querySelector('textarea');
   if(el&&el.value===promoMessage(location.search)&&!matchesPromo(promotion,nextType,nextInterest))el.value='';
   setType(nextType);
   setInterest(nextInterest);
 }
 async function submit(e:React.FormEvent){e.preventDefault();if(!form.current)return;const data=Object.fromEntries(new FormData(form.current));const utm=readCampaign(consentAllowsAnalytics(),location.search);
 const result=validateLead({...data,promotion:discounted?promotion:undefined,privacy:data.privacy==='on',startedAt:started.current,utm});if(!result.ok){setErrors(result.errors);setStatus('Controlla i campi indicati.');setTimeout(()=>{form.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()},0);return}setErrors({});
 if(!ready){location.href=emailDraft(result.lead);setStatus('Completa l’invio nel tuo programma di posta. Se non si apre, scrivici a info@univibegroup.it.');track('email_draft',{type:result.lead.type,...utm});return}
 setPending(true);setStatus('Invio in corso…');try{const response=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(result.lead)});const body=await response.json();if(!response.ok){setStatus(body.message||'Invio non riuscito. Riprova o contattaci via email.');return}setStatus('Richiesta ricevuta. Grazie per averci raccontato il tuo progetto.');form.current.reset();track('lead_submitted',{type:result.lead.type,...utm});}catch{setStatus('Connessione non disponibile. Riprova o scrivi a info@univibegroup.it.')}finally{setPending(false)}
 }
 function error(name:string){return errors[name]?<span className="field-error" id={`${name}-error`}>{errors[name]}</span>:null}
 return <form ref={form} onSubmit={submit} className="contact-form" id="richiesta" noValidate>{discounted&&<div className="promo-confirmation" role="status"><CheckCircle2 size={21} aria-hidden="true"/><span>{promoLabel}</span><button aria-expanded={editing} type="button" className="edit-choice" onClick={()=>setEditing(v=>!v)}>{editing?'Chiudi':'Modifica'}</button></div>}<div className="form-heading"><span className="eyebrow">{discounted?"Il tuo preventivo":"Il tuo progetto"}</span><p className="small">* Campi obbligatori</p></div><div className="form-grid"><label>Nome e cognome *<input name="name" autoComplete="name" maxLength={100} required placeholder="Nome e cognome" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name?'name-error':undefined}/>{error('name')}</label><label>Email *<input name="email" type="email" autoComplete="email" maxLength={254} required placeholder="nome@azienda.it" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email?'email-error':undefined}/>{error('email')}</label><label className={compact?"wide-field":undefined}>Azienda<input name="company" placeholder="Facoltativo" autoComplete="organization" maxLength={160}/></label><label hidden={compact}>Tipo di richiesta *<select name="type" value={type} onChange={e=>updateChoice(e.target.value,interest)}>{requestTypes.map(t=><option key={t}>{t}</option>)}</select>{error('type')}</label></div><label hidden={compact}>Area di interesse<select name="interest" value={interest} onChange={e=>updateChoice(type,e.target.value)}><option value="">Definiamola insieme</option>{interests.map(d=><option key={d.title}>{d.title}</option>)}{interest&&!interests.some(p=>p.title===interest)&&<option>{interest}</option>}</select></label><label>Di cosa hai bisogno? *<textarea name="message" rows={4} minLength={20} maxLength={3000} required placeholder={interest===grantsTitle||grants.some(g=>g.name===interest)?'Indica il comune, il settore, il progetto e il budget previsto. Hai già avviato l’investimento?':discounted?"Descrivi il software che vorresti realizzare e le funzioni che ti servono.":"Ad esempio, vorrei collegare il mio e-commerce al magazzino."} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message?'message-error':undefined}/>{error('message')}</label><div className="honeypot" aria-hidden="true"><label>Lascia vuoto questo campo<input name="website" tabIndex={-1} autoComplete="off"/></label></div><label className="checkbox-row"><input type="checkbox" name="privacy" required aria-invalid={Boolean(errors.privacy)} aria-describedby={errors.privacy?'privacy-error':undefined}/><span>Ho letto le <Link href="/privacy-policy">informazioni sul trattamento dei dati</Link>. *</span></label>{error('privacy')}{!ready&&<p className="form-notice"><CheckCircle2 size={18} aria-hidden="true"/><span>Si aprirà la tua app di posta. Controlla la richiesta e premi Invia.</span></p>}<button type="submit" className="action action-primary" disabled={pending}>{pending?'Invio…':ready?'Invia la richiesta':'Prepara email'}<ArrowUpRight size={20}/></button><p className="form-status" role="status" aria-live="polite">{status}</p></form>
}

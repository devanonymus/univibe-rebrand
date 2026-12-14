'use client';
import {useEffect,useRef,useState} from 'react';
import {ArrowLeft,ArrowRight,ArrowUpRight,CheckCircle2,ChevronRight,Code2,Headphones,Layers3,Mail,MessageCircle,Monitor,Server,TicketCheck,X} from 'lucide-react';
import {site} from '@/lib/config';
import {topics,reference,draft,emailValid,type Ticket} from '@/lib/ticket';

const icons=[Headphones,Code2,Server,Monitor,Layers3,MessageCircle];
const empty:Ticket={id:'',topic:'',name:'',email:'',message:'',website:''};
const direct=process.env.NEXT_PUBLIC_TICKET_MAIL==='aruba';
export function TicketBot(){
 const dialog=useRef<HTMLDialogElement>(null),title=useRef<HTMLHeadingElement>(null);
 const [step,go]=useState(1),[ticket,set]=useState(empty),[wa,channel]=useState(false);
 const [busy,sending]=useState(false),[error,fail]=useState(''),[fallback,manual]=useState(false);
 function change(values:Partial<Ticket>){set(t=>({...t,...values,id:''}));fail('');manual(false)}
 function back(){fail('');go(step-1)}
 function reset(){set(empty);channel(false);fail('');manual(false);go(1)}
 useEffect(()=>{if(dialog.current?.open){title.current?.focus();dialog.current.scrollTop=0}},[step]);
 const review=()=>{
  if(ticket.website||ticket.name.trim().length<2||ticket.message.trim().length<10){fail('Inserisci il nome e almeno 10 caratteri di descrizione.');return}
  if(!wa&&!emailValid(ticket.email)){fail('Controlla l’indirizzo email per la risposta.');return}
  if(!ticket.id)set({...ticket,id:reference()});
  fail('');go(3);
 };
 async function send(){
  if(busy)return;
  sending(true);fail('');
  try{
   const res=await fetch('/api/ticket.php',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(ticket),signal:AbortSignal.timeout(15000)});
   if(res.status===429){fail('Troppe richieste. Riprova tra qualche minuto o scegli WhatsApp.');return}
   if(res.status===422){fail('Controlla il nome, l’indirizzo email e la descrizione.');return}
   const data=await res.json();
   if(!res.ok||data.accepted!==true||data.id!==ticket.id)throw Error();
   go(4);
  }catch{manual(true);fail('Invio non confermato. Usa la tua app di posta o scegli WhatsApp. Mantieni lo stesso codice per evitare duplicati.')}
  finally{sending(false)}
 }
 const handoff=wa||!direct||fallback;
 return <>
 <button className="ticket-launch" aria-label="Apri ticket" aria-haspopup="dialog" onClick={()=>dialog.current?.showModal()}><TicketCheck size={21}/><span>Apri ticket</span></button>
 <dialog className="ticket-panel" ref={dialog} aria-labelledby="ticket-title" onCancel={e=>{if(busy)e.preventDefault()}} onClose={()=>{if(step>=4)reset()}}>
  <header><span><TicketCheck size={19}/> Assistenza Univibe</span><button aria-label="Chiudi ticket" disabled={busy} onClick={()=>dialog.current?.close()}><X size={21}/></button></header>
  <div className="ticket-inner">
   {step<4&&<div className="ticket-progress"><span>Passaggio {step} di 3</span>{[1,2,3].map(n=><i key={n} data-active={n<=step}/>)}</div>}
   <h2 id="ticket-title" tabIndex={-1}>{['','Come possiamo aiutarti?','Raccontaci cosa ti serve','Controlla il ticket','Richiesta inoltrata',wa?'Completa su WhatsApp':'Completa nella posta'][step]}</h2>
   {step===1&&<><p>Scegli un argomento. Ti guidiamo nell’apertura di un ticket via email o WhatsApp.</p>
   <div className="ticket-topics">{topics.map((topic,i)=>{const Icon=icons[i];return <button key={topic} onClick={()=>{if(topic!==ticket.topic)change({topic});go(2)}}><Icon size={20}/>{topic}<ChevronRight size={17}/></button>})}</div></>}
   {step===2&&<form onSubmit={e=>{e.preventDefault();review()}}>
    <p className="ticket-topic">{ticket.topic}</p>
    <fieldset><legend>Come vuoi inviare il ticket?</legend>
     {[false,true].map(value=><button type="button" key={String(value)} aria-pressed={wa===value} onClick={()=>{channel(value);fail('')}}>{value?<><MessageCircle size={17}/>WhatsApp</>:<><Mail size={17}/>Email</>}</button>)}
    </fieldset>
    <label>Nome e cognome<input required autoComplete="name" name="name" maxLength={70} value={ticket.name} onChange={e=>change({name:e.target.value})}/></label>
    {!wa&&<label>Email per la risposta<input type="email" name="email" autoComplete="email" required maxLength={120} value={ticket.email} onChange={e=>change({email:e.target.value})}/></label>}
    <input type="text" name="website" className="honeypot" aria-hidden="true" tabIndex={-1} autoComplete="off" value={ticket.website} onChange={e=>change({website:e.target.value})}/>
    <label>Descrizione<textarea required minLength={10} maxLength={600} rows={3} value={ticket.message} onChange={e=>change({message:e.target.value})} placeholder="Indica il servizio e descrivi la richiesta in poche righe."/></label>
    <small>Evita password, dati riservati e informazioni sanitarie.</small>
    <div className="ticket-row"><button type="button" onClick={back}><ArrowLeft size={17}/>Indietro</button><button className="ticket-primary">Riepilogo <ArrowRight size={17}/></button></div>
   </form>}
   {step===3&&<>
    <div className="ticket-summary"><b>{ticket.id}</b><h3>{ticket.topic}</h3><p>{ticket.name}{!wa&&<><br/>{ticket.email}</>}</p><p>{ticket.message}</p></div>
    <p>{wa?'WhatsApp aprirà un messaggio per '+site.phone+'. Premi Invia nell’app per completare la richiesta.':handoff?'Si aprirà la posta del tuo dispositivo. Premi Invia per scriverci a '+site.email+'.':'Il sito invierà il ticket a '+site.email+'. Ti risponderemo all’indirizzo indicato.'}</p>
    <a className="ticket-privacy" href="/privacy-policy" target="_blank" rel="noopener noreferrer">Come trattiamo i dati <ArrowUpRight size={14}/></a>
    <div className="ticket-row"><button onClick={back} disabled={busy}><ArrowLeft size={17}/>Modifica</button>
    {handoff?<a className="ticket-primary" href={draft(ticket,wa)} rel="noopener noreferrer" target={wa?'_blank':undefined} onClick={()=>go(5)}>{wa?'Apri WhatsApp':'Apri la posta'}<ArrowUpRight size={17}/></a>:
    <button className="ticket-primary" disabled={busy} onClick={send}>{busy?'Invio…':'Invia ticket'}<ArrowRight size={17}/></button>}</div>
    {fallback&&!wa&&<button className="ticket-alternate" onClick={()=>{channel(true);fail('')}}>Usa WhatsApp</button>}
   </>}
   {step>=4&&<>
    <div className="ticket-code">{step===4&&<CheckCircle2 size={22}/>}{ticket.id}</div>
    <p>{step===4?'Il server di posta ha accettato il ticket. Conserva il codice per le prossime comunicazioni.':'Premi Invia nell’app. Il sito non può verificare l’invio. Se l’app non si apre, usa il recapito '+(wa?site.phone:site.email)+' e indica il codice del ticket.'}</p>
    <div className="ticket-row">{step===5&&<button onClick={()=>go(3)}><ArrowLeft size={17}/>Riepilogo</button>}<button className="ticket-primary" onClick={()=>dialog.current?.close()}>Chiudi</button></div>
   </>}
   {error&&<p role="alert">{error}</p>}
   {step<4&&!busy&&ticket.topic&&<button className="ticket-clear" onClick={reset}>Cancella bozza</button>}
  </div>
 </dialog></>
}

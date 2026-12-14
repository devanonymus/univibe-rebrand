'use client';
import {useEffect,useRef,useState} from 'react';
import {Send} from 'lucide-react';
import Link from 'next/link';
type Message={role:'user'|'assistant';content:string};
export function Uvi({close}:{close:()=>void}){
 const [messages,setMessages]=useState<Message[]>([]);
 const [assistant,setAssistant]=useState('advisor');
 const [question,setQuestion]=useState('');
 const [busy,setBusy]=useState(false);
 const [error,setError]=useState('');
 const log=useRef<HTMLDivElement>(null);
 useEffect(()=>{if(log.current)log.current.scrollTop=log.current.scrollHeight},[messages,busy]);
 async function send(e:React.FormEvent){
  e.preventDefault();
  if(!question.trim()||busy)return;
  const history:Message[]=[...messages,{role:'user',content:question.trim()}];
  setBusy(true);setError('');setMessages(history);setQuestion('');
  try{
   const res=await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({assistant,messages:history.slice(-14)}),signal:AbortSignal.timeout(35000)});
   const data=await res.json();
   if(!res.ok||!data.reply)throw Error(data.error||'Risposta non disponibile.');
   setMessages([...history,{role:'assistant',content:data.reply}]);
  }catch{
   setMessages(messages);setQuestion(question);
   setError('UVI non è disponibile in questo momento. Riprova tra poco o scrivici.');
  }finally{setBusy(false)}
 }
 return <div className="uvi">
  <h2>Parla con UVI</h2>
  <p>Assistente AI di Univibe. Per risponderti, UVI invia la conversazione a OpenAI. Evita dati personali o riservati. <Link href="/privacy-policy" onClick={close}>Privacy</Link></p>
  <select value={assistant} disabled={busy} aria-label="Argomento" onChange={e=>{setAssistant(e.target.value);setMessages([]);setError('')}}>
   <option value="advisor">Consulenza</option><option value="technology">Tecnologia</option><option value="growth">Crescita</option>
  </select>
  <div role="log" aria-label="Conversazione" ref={log}>
   {messages.map((m,i)=><p key={i} className={m.role}><strong>{m.role==='user'?'Tu':'UVI'}</strong> {m.content}</p>)}
   {busy&&<p>UVI sta rispondendo…</p>}
  </div>
  {error&&<p role="alert">{error}</p>}
  <form onSubmit={send}>
   <input type="text" value={question} onChange={e=>setQuestion(e.target.value)} disabled={busy} required maxLength={1800} placeholder="Scrivi una domanda" aria-label="Domanda per UVI"/>
   <button type="submit" disabled={busy||!question.trim()} aria-label="Invia a UVI"><Send size={18}/></button>
  </form>
  <Link href="/contatti" onClick={close}>Contatta il team</Link>
 </div>
}

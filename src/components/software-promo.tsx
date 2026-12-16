'use client';
import {useEffect,useRef,useState} from 'react';
import {usePathname} from 'next/navigation';
import Link from 'next/link';
import {ArrowRight,X,PanelsTopLeft,UsersRound,Smartphone,AppWindow,BadgePercent,Check} from 'lucide-react';
import {eligiblePage,promoHref,promoSessionKey,softwarePromo,softwareKinds} from '@/lib/promotion';
import {PromoDashboard} from './promo-dashboard';

let shown=false;
const icons=[PanelsTopLeft,UsersRound,Smartphone,AppWindow];
export function SoftwarePromo(){
 const ref=useRef<HTMLDialogElement>(null);
 const [kind,setKind]=useState('');
 const pathname=usePathname();
 useEffect(()=>{
   const dialog=ref.current;
   if(!dialog)return;
   if(!eligiblePage(pathname)){dialog.close();return;}
   if(typeof dialog.showModal!=='function')return;
   function show(){
     if(!dialog?.isConnected||dialog.open)return;
     dialog.showModal();
     shown=true;
     try{sessionStorage.setItem(promoSessionKey,'1');}catch{}
   }
   window.addEventListener('univibe:promo',show);
   let seen=shown;
   try{seen=seen||sessionStorage.getItem(promoSessionKey)==='1';}catch{}
   const directHome=pathname==='/'&&!document.referrer&&!location.search&&(!location.hash||location.hash==='#/');
   if(!seen&&directHome)show();
   return ()=>window.removeEventListener('univibe:promo',show);
 },[pathname]);
 function dismiss(){ref.current?.close()}
 if(!softwarePromo.active||pathname.replace(/\/$/,'')==='/prodotti/soluzioni-nfc')return null;
 return <dialog ref={ref} className="software-promo" aria-labelledby="software-promo-title"
   aria-describedby="software-promo-description" onClick={e=>{if(e.target===e.currentTarget)dismiss()}}>
   <div className="promo-inner" data-nosnippet="">
    <button className="promo-close" onClick={dismiss} aria-label="Chiudi promozione" type="button"><X size={20}/></button>
    <div className="promo-art" aria-hidden="true">
     <div className="promo-value">−{softwarePromo.percent}<small>%</small></div>
     <PromoDashboard/>
    </div>
    <div className="promo-copy">
     <div className="promo-caption"><BadgePercent size={17} aria-hidden="true"/>Offerta Univibe</div>
     <h2 id="software-promo-title">Software <span>su misura</span></h2>
     <p id="software-promo-description">Gestisci ordini, clienti e attività in un unico posto. Risparmia il <strong>{softwarePromo.percent}% sullo sviluppo</strong>.</p>
     <fieldset>
      <legend>Che cosa vuoi realizzare?</legend>
      <div className="promo-choices">{softwareKinds.map((option,i)=>{
       const Icon=icons[i];
       const selected=option.id===kind;
       return <button key={option.id} type="button" aria-pressed={selected} onClick={()=>setKind(selected?'':option.id)}>
        <Icon size={18} aria-hidden="true"/>{option.label}{selected&&<Check size={16} aria-hidden="true"/>}
       </button>
      })}</div>
     </fieldset>
     <Link href={promoHref+(kind?'&software='+kind:'')} className="action action-primary" onClick={dismiss}>Richiedi il preventivo scontato <ArrowRight size={19} aria-hidden="true"/></Link>
     <button type="button" className="promo-skip" onClick={dismiss}>Continua sul sito</button>
    </div>
   </div>
 </dialog>
}

import {matchesPromo,promoLabel,softwarePromo} from './promotion';
export const requestTypes=['Consulenza','Richiesta commerciale','Informazioni prodotto','Collaborazione','Contatto istituzionale'] as const;
export type Lead={name:string;email:string;company:string;type:string;interest:string;message:string;privacy:boolean;website:string;startedAt:number;utm:Record<string,string>;promotion?:string};
const text=(v:unknown,max:number)=>typeof v==='string'?v.trim().slice(0,max):'';
export function validateLead(input:unknown):{ok:true;lead:Lead}|{ok:false;errors:Record<string,string>}{
 if(!input||typeof input!=='object'||Array.isArray(input))return {ok:false,errors:{form:'Richiesta non valida.'}};
 const v=input as Record<string,unknown>,errors:Record<string,string>={};
 const lead:Lead={name:text(v.name,100),email:text(v.email,254),company:text(v.company,160),type:text(v.type,60),interest:text(v.interest,120),message:text(v.message,3000),privacy:v.privacy===true,website:text(v.website,200),startedAt:typeof v.startedAt==='number'?v.startedAt:0,utm:{}};
 if(matchesPromo(v.promotion,lead.type,lead.interest))lead.promotion=softwarePromo.id;
 if(lead.name.length<2||typeof v.name!=='string'||v.name.length>100)errors.name='Inserisci un nome tra 2 e 100 caratteri.';
 if(!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(lead.email)||String(v.email).length>254)errors.email='Inserisci un indirizzo email valido.';
 if(!requestTypes.includes(lead.type as typeof requestTypes[number]))errors.type='Seleziona il tipo di richiesta.';
 if(lead.message.length<20||typeof v.message!=='string'||v.message.length>3000)errors.message='Descrivi il progetto in 20–3000 caratteri.';
 if(!lead.privacy)errors.privacy='Conferma di aver letto le informazioni sul trattamento.';
 if(v.utm&&typeof v.utm==='object')for(const k of ['utm_source','utm_medium','utm_campaign','utm_content','utm_term']){const value=text((v.utm as Record<string,unknown>)[k],120);if(value)lead.utm[k]=value}
 return Object.keys(errors).length?{ok:false,errors}:{ok:true,lead};
}
export function emailDraft(lead:Lead){
 const offer=matchesPromo(lead.promotion,lead.type,lead.interest)?promoLabel:'';
 const extra=offer?'\nPromozione: '+offer:'';
 const body=`Nome: ${lead.name}\nEmail: ${lead.email}\nAzienda: ${lead.company||'Non indicata'}\nRichiesta: ${lead.type}\nInteresse: ${lead.interest||'Da definire'}${extra}\n\n${lead.message}`;return `mailto:info@univibegroup.it?subject=${encodeURIComponent(`[Sito Univibe] ${offer||lead.type}`)}&body=${encodeURIComponent(body)}`}

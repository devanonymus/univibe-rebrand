import {divisions} from '../content/catalog';

const software=divisions.find(d=>d.slug==='digital-engineering')!;
export const softwarePromo={
 active:true,
 id:'software-30',
 title:'Software su misura',
 percent:30,
 interest:software.title,
 service:software.slug,
 type:'Richiesta commerciale'
} as const;

export const promoLabel=`${softwarePromo.title} · Sconto del ${softwarePromo.percent}%`;
export const promoHref=`/contatti?promo=${softwarePromo.id}`;
export const promoSessionKey=`univibe-promo-${softwarePromo.id}-v1`;

export function eligiblePage(path:string){
 return softwarePromo.active && !['/prodotti/soluzioni-nfc','/note-legali','/privacy-policy','/cookie-policy','/contatti'].includes(path.replace(/\/$/,''));
}

export function matchesPromo(id:unknown,type:string,interest:string){
 return softwarePromo.active && id===softwarePromo.id &&
   type===softwarePromo.type && interest===softwarePromo.interest;
}

export const softwareKinds=[
 {id:'gestionale',label:'Gestionale',description:'un gestionale'},
 {id:'crm',label:'CRM',description:'un CRM'},
 {id:'app',label:'App mobile',description:'un’app mobile'},
 {id:'web',label:'App web',description:'un’app web'}
];

export function promoMessage(search:string){
 const query=new URLSearchParams(search);
 if(!softwarePromo.active||query.get('promo')!==softwarePromo.id)return '';
 const kind=softwareKinds.find(option=>option.id===query.get('software'));
 return kind?'Vorrei un preventivo per '+kind.description+' su misura. ':'';
}

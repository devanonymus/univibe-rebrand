import {site} from './config';

export const offers = [
  {count:1, title:'Una targhetta', price:'19,90 €'},
  {count:3, title:'Tre targhette', price:'44,90 €'},
  {count:5, title:'Cinque targhette', price:'64,90 €'},
] as const;
export type Pack = typeof offers[number];

export function whatsappNfc(pack?:Pack){
  const text=pack ?
    `Ciao, vorrei richiedere ${pack.count} ${pack.count===1?'targhetta':'targhette'} NFC per recensioni Google a ${pack.price} IVA inclusa, con configurazione inclusa. Prima di confermare l’ordine vorrei concordare la consegna e gli eventuali costi. La mia attività si trova a…` :
    'Ciao, vorrei acquistare le targhette NFC per recensioni Google. La mia attività si trova a…';
  return site.whatsapp+'?text='+encodeURIComponent(text);
}

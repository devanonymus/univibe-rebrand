'use client';
import {useEffect} from 'react';
import {usePathname} from 'next/navigation';
import {captureCampaign,readCampaign} from '@/lib/campaign';
import {consentAllowsAnalytics,track} from './preferences';

export function Attribution(){
 const pathname=usePathname();
 useEffect(()=>{
   function sync(){captureCampaign(consentAllowsAnalytics(),location.search)}
   function click(event:MouseEvent){
    if(!(event.target instanceof Element)||!consentAllowsAnalytics())return;
    const link=event.target.closest('a');
    if(!link)return;
    const href=link.getAttribute('href')||'';
    const action=href.startsWith('tel:')?'phone_click':href.startsWith('mailto:')?'email_click':
     href.startsWith('https://wa.me/')?'whatsapp_click':href.includes('/contatti')?'contact_click':'';
    if(action)track(action,{page:pathname,...readCampaign(true,location.search)});
   }
   sync();
   window.addEventListener('univibe:consent',sync);
   window.addEventListener('storage',sync);
   document.addEventListener('click',click);
   return ()=>{
    window.removeEventListener('univibe:consent',sync);
    window.removeEventListener('storage',sync);
    document.removeEventListener('click',click);
   }
 },[pathname]);
 return null;
}

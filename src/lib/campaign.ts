export const campaignKey='univibe-source-v1';
export const campaigns=['software','web','marketing','it','gdpr','strategia','formazione','serravia','salon','nfc','seo','ai'];
export function campaignTags(search:string):Record<string,string>{
 const q=new URLSearchParams(search);
 const content=q.get('utm_content')||'';
 if(q.get('utm_source')!=='google'||q.get('utm_medium')!=='cpc'||q.get('utm_campaign')!=='univibe_search_it'||!campaigns.includes(content))return {};
 return {utm_source:'google',utm_medium:'cpc',utm_campaign:'univibe_search_it',utm_content:content};
}
export function readCampaign(allowed:boolean,search:string){
 if(!allowed)return {};
 const current=campaignTags(search);
 if(current.utm_content)return current;
 try{return campaignTags(sessionStorage.getItem(campaignKey)||'')}catch{return {}}
}
export function captureCampaign(allowed:boolean,search:string){
 try{
   if(!allowed){sessionStorage.removeItem(campaignKey);return}
   const params=campaignTags(search);
   if(params.utm_content)sessionStorage.setItem(campaignKey,new URLSearchParams(params).toString());
   else if(new URLSearchParams(search).has('utm_source'))sessionStorage.removeItem(campaignKey);
 }catch{}
}

import type { NextConfig } from 'next';
import { redirects } from './src/content/redirects';
if(process.env.SITE_INDEXABLE==='true'&&!/^https:\/\/www\.univibegroup\.it\/?$/.test(process.env.NEXT_PUBLIC_SITE_URL||'')){
 throw new Error('Per la build pubblica indicare NEXT_PUBLIC_SITE_URL=https://www.univibegroup.it');
}
const config: NextConfig = {
  poweredByHeader:false,
  output:'standalone',
  async redirects(){ return redirects.map(([source,destination])=>({source,destination,statusCode:301})); },
  async headers(){return [{source:'/:path*',headers:[
    {key:'X-Content-Type-Options',value:'nosniff'},
    {key:'X-Frame-Options',value:'DENY'},
    {key:'Referrer-Policy',value:'strict-origin-when-cross-origin'},
    {key:'Permissions-Policy',value:'camera=(), microphone=(), geolocation=()'},
    {key:'Content-Security-Policy',value:"default-src 'self'; script-src 'self' 'unsafe-inline'"+(process.env.NODE_ENV==='development'?" 'unsafe-eval'":"")+"; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'"},
    ...(process.env.SITE_INDEXABLE==='true'?[]:[{key:'X-Robots-Tag',value:'noindex, nofollow'}])
  ]}];}
};
export default config;

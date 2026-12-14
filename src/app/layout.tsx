import {Attribution} from '@/components/attribution';
import type {Metadata} from 'next';
import '@fontsource/manrope/latin-400.css';
import '@fontsource/manrope/latin-500.css';
import '@fontsource/manrope/latin-600.css';
import '@fontsource/manrope/latin-700.css';
import '@fontsource/inter/latin-400.css';
import '@fontsource/inter/latin-500.css';
import './globals.css';
import './home.css';
import './brand.css';
import './promotion.css';
import './experience.css';
import {SoftwarePromo} from '@/components/software-promo';
import {Header} from '@/components/header';
import {Footer} from '@/components/footer';
import {site} from '@/lib/config';
export const metadata:Metadata={metadataBase:new URL(site.url),title:{default:'Univibe Group — Tecnologia, innovazione e sviluppo aziendale',template:'%s | Univibe Group'},description:'Univibe Group affianca aziende, professionisti, enti e attività commerciali nello sviluppo tecnologico, organizzativo e commerciale.',robots:{index:site.indexable,follow:site.indexable},openGraph:{type:'website',locale:'it_IT',siteName:site.name,images:[{url:'/opengraph-image',width:1200,height:630}]},twitter:{card:'summary_large_image'},verification:process.env.GOOGLE_SITE_VERIFICATION?{google:process.env.GOOGLE_SITE_VERIFICATION}:undefined};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="it" data-scroll-behavior="smooth"><body><Header/><main id="main">{children}</main><Footer/><Attribution/><SoftwarePromo/></body></html>}

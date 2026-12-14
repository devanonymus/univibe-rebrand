import {ImageResponse} from 'next/og';
import {readFile} from 'node:fs/promises';
import path from 'node:path';

export const alt='Univibe Group — Tecnologia, innovazione e sviluppo aziendale';
export const size={width:1200,height:630};
export const contentType='image/png';
export default async function Image(){
 const logo=await readFile(path.join(process.cwd(),'public/images/univibe-og.png'));
 return new ImageResponse(
   <div style={{background:'#fff',width:'100%',height:'100%',display:'flex',flexDirection:'column',padding:'64px 78px',color:'#111317',fontFamily:'sans-serif'}}>
    <img alt="Univibe Group" width={342} height={114} style={{marginLeft:-33}} src={'data:image/png;base64,'+logo.toString('base64')}/>
    <div style={{fontSize:81,lineHeight:1.04,marginTop:76,letterSpacing:-3}}>Tecnologia, innovazione</div>
    <div style={{fontSize:72,lineHeight:1.12,color:'#3A48F5',letterSpacing:-3}}>e sviluppo aziendale</div>
    <div style={{marginTop:'auto',fontSize:22,borderTop:'2px solid #3A48F5',paddingTop:22}}>SOFTWARE   /   CONSULENZA   /   MARKETING   /   FORMAZIONE</div>
   </div>,size)
}

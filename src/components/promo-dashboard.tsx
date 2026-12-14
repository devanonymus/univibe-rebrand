// Esempio illustrativo di un gestionale, senza dati o risultati di clienti.
export function PromoDashboard(){
 return <svg className="promo-screen" aria-hidden="true" viewBox="0 0 450 310" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
   <linearGradient id="sales-color" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#5267ff" stopOpacity=".4"/><stop offset="1" stopColor="#5267ff" stopOpacity=".02"/></linearGradient>
  </defs>
  <rect x="1" y="1" width="448" height="308" rx="15" fill="#F5F7FE" stroke="white" strokeWidth="2"/>
  <path d="M16 1H49V309H16Q1 309 1 294V16Q1 1 16 1" fill="#141A48"/>
  <path d="M16 18V28A8 8 0 0 0 32 28V24" stroke="white" strokeWidth="5"/>
  <path d="M29.5 18L34.5 14V20L29.5 24Z" fill="#899bff"/>
  <rect x="10" y="55" width="30" height="30" rx="7" fill="#5564ff"/>
  <g stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
   <path d="M19 64h4v4h-4zM27 64h4v4h-4zM19 72h4v4h-4zM27 72h4v4h-4z"/>
   <path opacity=".74" d="M19 112v-5m6 5v-12m6 12v-8M19 145h12v-13h-12zM22 130v4m6-4v4m-9 3h12M19 178a6 6 0 0 1 12 0m-6-12a3 3 0 1 0 .1 0"/>
  </g>
  <g fill="#1e244f" fontFamily="Inter,sans-serif" fontSize="11">
   <text x="69" y="33" fontWeight="600" fontSize="17">Panoramica</text>
   <circle cx="416" cy="27" r="13" fill="#d9e3ff"/><text x="409" y="31" fontSize="10">AB</text>
   <rect x="68" y="54" width="224" height="151" fill="white" rx="9"/>
   <text x="82" y="77" fontWeight="600">Ordini</text><text x="223" y="77" fontSize="9" fill="#747d98">Ultimi 7 giorni</text>
   {[97,119,141,163].map(y=><path key={y} d={`M82 `+y+'H278'} stroke="#e8eaf3" strokeDasharray="3 3"/>)}
   <path d="M82 153C97 151 105 137 114 139S132 149 146 139S165 113 180 121S201 135 214 121S234 96 246 105S267 107 278 89V163H82Z" fill="url(#sales-color)"/>
   <path d="M82 153C97 151 105 137 114 139S132 149 146 139S165 113 180 121S201 135 214 121S234 96 246 105S267 107 278 89" fill="none" stroke="#4356ff" strokeWidth="3" strokeLinecap="round"/>
   <circle cx="278" cy="89" r="4" fill="#4356ff" stroke="white" strokeWidth="1.6"/>
   {['Lun','Mar','Mer','Gio','Ven','Sab','Dom'].map((day,i)=><text key={day} x={82+i*30} y="187" fontSize="8.6" fill="#777e98">{day}</text>)}
   <rect x="305" y="54" width="125" height="151" fill="white" rx="9"/>
   <text x="318" y="77" fontWeight="600">Progetti attivi</text>
   <circle cx="367" cy="136" r="36" fill="none" stroke="#e5e9ff" strokeWidth="12"/>
   <circle cx="367" cy="136" r="36" fill="none" stroke="#91a2ff" strokeWidth="12" strokeDasharray="177 230" transform="rotate(-90 367 136)"/>
   <circle cx="367" cy="136" r="36" fill="none" stroke="#4b5cfc" strokeWidth="12" strokeDasharray="123 230" transform="rotate(-90 367 136)"/>
   <text x="356" y="143" fontWeight="600" fontSize="20">18</text>
   <rect x="68" y="217" width="362" height="81" rx="9" fill="white"/>
   <text x="82" y="239" fontWeight="600">Attività recenti</text>
   {[257,280].map((y,i)=><g key={y}><circle cx="88" cy={y} r="7" fill={i?'#dddbff':'#bcf0da'}/><rect x="102" y={y-3} width={i?69:90} height="6" rx="3" fill="#dedff2"/><rect x="235" y={y-3} width="55" height="6" rx="3" fill="#e2e5f5"/><rect x="348" y={y-6} width="56" height="12" rx="6" fill={i?'#dddbff':'#bcf0da'}/></g>)}
  </g>
 </svg>
}

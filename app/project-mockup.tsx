const specs:Record<string,[string,string,string[]]> = {
'Sonavra':['#6855ce','Transcription workspace',['Interview recording.wav','Speaker 01 · 00:12','Speaker 02 · 00:48']],
'Rumble Unified Payment Flow':['#68a72c','Complete your subscription',['Premium membership','Card ending in 4242','Pay securely']],
'Skattebasserne':['#287b68','Din skattesag',['Upload dit brev','AI-gennemgang','Din fuldmagt']],
'Locals':['#d54e47','Creator community',['Latest posts','Members discussion','Exclusive video']],
'awamo360':['#147d93','Banking operations',['Loan portfolio','Savings accounts','Fixed deposits']],
'Formula.Monks Topology':['#7656c8','Workflow automation',['New request','Review and approve','Publish result']],
'Traccar SaaS':['#287dc8','Live fleet tracking',['Vehicle 01 · Moving','Vehicle 02 · Parked','Vehicle 03 · Moving']],
'Sliding Tiles':['#dc8b34','Sliding puzzle',['Moves: 24','Time: 01:42','New game']],
'Airtable Client':['#b67d27','Typed API client',['import { Airtable }','await table.select()','return records']],
'Dubai Chamber Match':['#98723a','Business opportunities',['Trade partners','Market opportunities','Recommended matches']],
'PIMIS':['#39735b','Information management',['Project registry','Pending approvals','Audit history']],
'PayWay Express':['#2475b5','Merchant payments',['New payment','Scheduled transfers','Transaction history']],
'Market Intel':['#168b7a','Market intelligence',['NASDAQ 100','BTC / USD','Market signals']],
'TickScope':['#467bd5','Live tick stream',['Bid / Ask','Order flow','Recent ticks']],
'GlobeShift':['#7465c8','Global trading sessions',['Tokyo','London','New York']],
'Passmint':['#358b76','Pass management',['Your passes','Create pass','Recent activity']],
'airtable-client':['#b67d27','TypeScript SDK',['Typed records','Query builder','API response']],
'mui-extensions / @infinite-debugger/react-mui':['#1675d1','Component playground',['Buttons','Data grid','Dialog']],
'@infinite-debugger/swagger-to-ts':['#72962d','Schema converter',['OpenAPI schema','Generate types','TypeScript output']],
'infinite-debugger/rmk-utils':['#7656c8','Utility library',['Collections','Strings','Async helpers']],
'SVG Map Extra':['#267c9b','Interactive map',['Regions','Map layers','Selected area']],
'cropit contribution':['#b35f83','Image editor',['Upload image','Crop area','Export preview']]
};
export default function ProjectMockup({name}:{name:string}){
 const images: Record<string,string> = {'Sonavra':'sonavra','Skattebasserne':'skattebasserne','Market Intel':'market-intel','Traccar SaaS':'traccar','Rumble Unified Payment Flow':'rumble','Locals':'locals','awamo360':'awamo360','Formula.Monks Topology':'topology','Sliding Tiles':'sliding-tiles','Airtable Client':'airtable-client','airtable-client':'airtable-client'};
 const image=images[name];
 if(image)return <div className="product-art" style={{padding:0,background:'transparent'}}><img src={'/projects/'+image+'.webp'} alt={name+' — illustrative product preview'} width={750} height={490} style={{width:'100%',height:'100%',objectFit:'contain',display:'block'}} /></div>;
 const [accent,title,rows]=specs[name]||['#6855ce',name,['Overview','Activity','Settings']];
 return <IllustrativeDashboard name={name} accent={accent} title={title} rows={rows}/>;
}

function IllustrativeDashboard({name,accent,title,rows}:{name:string;accent:string;title:string;rows:string[]}){
 const kind=/PayWay/.test(name)?'payments':/Dubai/.test(name)?'matches':/PIMIS/.test(name)?'registry':/TickScope/.test(name)?'ticks':/GlobeShift|SVG Map/.test(name)?'map':/Passmint/.test(name)?'passes':/mui/.test(name)?'components':/cropit/.test(name)?'editor':'code';
 const metrics:Record<string,string[]>={payments:['UGX 48.2M','1,284','99.8%'],matches:['128','46','92%'],registry:['248','18','86%'],ticks:['18,432','0.8 ms','Live'],map:['03','02','UTC'],passes:['128','24','96%'],components:['24','08','Ready'],editor:['1600 px','900 px','PNG'],code:['24','12','Passed']};
 const labels:Record<string,string[]>={payments:['Processed volume','Transactions','Success rate'],matches:['Active businesses','New matches','Match confidence'],registry:['Registered projects','Pending review','Completion'],ticks:['Events received','Latency','Connection'],map:['Sessions','Active now','Time zone'],passes:['Active passes','Issued today','Valid'],components:['Components','Variants','Status'],editor:['Width','Height','Format'],code:['Exports','Test suites','Build']};
 const table=kind==='payments'?['Merchant settlement','Scheduled transfer','Card payment']:kind==='matches'?['Logistics & distribution','Renewable energy','Technology services']:kind==='registry'?['Digital infrastructure','Service integration','Regional connectivity']:rows;
 const dark=kind==='ticks'||kind==='code'||kind==='map';
 const bg=dark?'#111b2c':'#f3f6fa', panel=dark?'#1b2940':'#ffffff', ink=dark?'#e7eef9':'#24334b', muted=dark?'#9cacc4':'#66768d', line=dark?'#34435b':'#dce4ee';
 return <div className="product-art" style={{padding:0,background:'transparent'}}><svg viewBox="0 0 750 490" role="img" aria-label={name+' — illustrative product preview'} style={{display:'block',width:'100%',height:'100%',maxHeight:'100%'}} fontFamily="Arial, sans-serif">
 <rect width="750" height="490" rx="16" fill="#101a2c"/><circle cx="650" cy="65" r="180" fill={accent} opacity=".15"/><rect x="27" y="40" width="696" height="414" rx="12" fill="#050a13" opacity=".5"/><rect x="22" y="32" width="706" height="414" rx="10" fill={bg}/>
 <rect x="22" y="32" width="706" height="32" rx="10" fill="#202b3e"/><rect x="22" y="54" width="706" height="10" fill="#202b3e"/>{['#f28b82','#f7c66b','#75cba4'].map((c,i)=><circle key={c} cx={37+i*12} cy="48" r="3.5" fill={c}/>)}<text x="375" y="52" textAnchor="middle" fontSize="10" fill="#cbd5e1">{name}</text>
 <rect x="22" y="64" width="150" height="382" fill={dark?'#142035':'#e8eef5'}/><rect x="36" y="82" width="25" height="25" rx="7" fill={accent}/><text x="48.5" y="99" textAnchor="middle" fontSize="14" fontWeight="bold" fill="white">{name[0].toUpperCase()}</text><text x="68" y="98" fontSize="10" fontWeight="bold" fill={ink}>{name.length>19?name.slice(0,17)+'…':name}</text>
 {['Overview',...rows,'Settings'].map((r,i)=><g key={r}><rect x="32" y={123+i*35} width="130" height="28" rx="5" fill={i===0?accent:'transparent'} opacity={i===0?.16:1}/><rect x="43" y={132+i*35} width="9" height="9" rx="2" fill={i===0?accent:muted}/><text x="60" y={140+i*35} fontSize="10" fill={ink}>{r.length>19?r.slice(0,18)+'…':r}</text></g>)}
 <text x="190" y="88" fontSize="9" fill={muted}>WORKSPACE / OVERVIEW</text><text x="190" y="112" fontSize="19" fontWeight="bold" fill={ink}>{title}</text><rect x="619" y="89" width="90" height="24" rx="5" fill={accent}/><text x="664" y="104" textAnchor="middle" fontSize="10" fill="white">View activity</text>
 {metrics[kind].map((m,i)=><g key={i}><rect x={190+i*175} y="128" width="165" height="65" rx="7" fill={panel} stroke={line}/><text x={201+i*175} y="146" fontSize="10" fill={muted}>{labels[kind][i]}</text><text x={201+i*175} y="171" fontSize="20" fontWeight="bold" fill={ink}>{m}</text><path d={`M${300+i*175} 175 l9 -5 9 3 10 -12 12 -3`} fill="none" stroke={accent} strokeWidth="2"/></g>)}
 <rect x="190" y="205" width="345" height="122" rx="7" fill={panel} stroke={line}/><rect x="545" y="205" width="165" height="122" rx="7" fill={panel} stroke={line}/>
 <text x="202" y="224" fontSize="11" fontWeight="bold" fill={ink}>{kind==='code'?'Generated TypeScript':kind==='map'?'Session timeline':kind==='editor'?'Image preview':kind==='components'?'Component library':kind==='ticks'?'Live order flow':'Activity overview'}</text>
 {kind==='code'?<g>{['export interface Record {','  id: string;','  createdAt: Date;','  status: Status;','}'].map((r,i)=><text key={i} x="205" y={243+i*15} fontFamily="monospace" fontSize="11" fill={i%2?'#a5d6ff':'#c4a7ff'}>{r}</text>)}</g>:kind==='map'?<g>{['Tokyo','London','New York'].map((r,i)=><g key={r}><text x="203" y={250+i*24} fontSize="10" fill={muted}>{r}</text><rect x={265+i*55} y={239+i*24} width="100" height="13" rx="4" fill={accent} opacity={.55+i*.2}/></g>)}</g>:kind==='components'?<g>{['Primary','Secondary','Success'].map((r,i)=><g key={r}><rect x={205+i*105} y="245" width="95" height="27" rx="5" fill={i===1?line:accent}/><text x={252+i*105} y="262" textAnchor="middle" fontSize="10" fill={i===1?ink:'white'}>{r}</text></g>)}<rect x="205" y="283" width="310" height="25" rx="5" fill={bg} stroke={line}/><text x="216" y="299" fontSize="10" fill={muted}>Search components</text></g>:kind==='editor'?<g><rect x="245" y="233" width="230" height="80" rx="4" fill="#94b8c7"/><path d="M245 310l65 -52 45 35 52 -48 68 65" fill="#476b75"/><rect x="285" y="241" width="150" height="63" fill="none" stroke="white" strokeDasharray="4 3"/></g>:<g>{[0,1,2].map(i=><path key={i} d={`M204 ${245+i*24}H520`} stroke={line}/>)}{Array.from({length:18},(_,i)=><rect key={i} x={208+i*17} y={310-(18+i*2+Math.abs(Math.sin(i*1.8))*30)} width="10" height={18+i*2+Math.abs(Math.sin(i*1.8))*30} rx="2" fill={accent} opacity={.45+i*.03}/>)}</g>}
 <text x="557" y="224" fontSize="11" fontWeight="bold" fill={ink}>Status overview</text><circle cx="627" cy="269" r="27" fill="none" stroke={line} strokeWidth="9"/><circle cx="627" cy="269" r="27" fill="none" stroke={accent} strokeWidth="9" strokeDasharray="128 170" transform="rotate(-90 627 269)"/><text x="627" y="273" textAnchor="middle" fontSize="12" fontWeight="bold" fill={ink}>75%</text><text x="627" y="312" textAnchor="middle" fontSize="9" fill={muted}>Sample activity</text>
 <rect x="190" y="337" width="520" height="97" rx="7" fill={panel} stroke={line}/><text x="202" y="352" fontSize="10" fontWeight="bold" fill={ink}>Recent activity</text><text x="510" y="352" fontSize="9" fill={muted}>STATUS</text><text x="650" y="352" fontSize="9" fill={muted}>UPDATED</text>{table.slice(0,3).map((r,i)=><g key={r}><path d={`M202 ${359+i*23}H698`} stroke={line}/><text x="204" y={374+i*23} fontSize="10" fill={ink}>{r}</text><rect x="507" y={363+i*23} width="64" height="15" rx="7" fill={accent} opacity=".14"/><text x="539" y={374+i*23} fontSize="9" textAnchor="middle" fill={dark?'#b5e3d6':ink}>{i===1?'In review':'Active'}</text><text x="650" y={374+i*23} fontSize="9" fill={muted}>{i+1}h ago</text></g>)}
 <text x="375" y="473" textAnchor="middle" fontSize="10" fill="#aab9ce">Illustrative preview · sample data</text></svg></div>;
}

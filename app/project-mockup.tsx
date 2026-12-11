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
 const puzzle=name==='Sliding Tiles', map=/Traccar|SVG Map|GlobeShift/.test(name), code=/Client|client|swagger|utils/.test(name), audio=name==='Sonavra', payment=/Payment Flow|PayWay/.test(name), market=/Market Intel|TickScope/.test(name);
 return <div className="product-art" style={{'--mock-accent':accent} as React.CSSProperties}><div className="product-window"><div className="product-bar"><i/><i/><i/><span>{name}</span></div><div className="product-body"><aside><b>{name}</b>{rows.map(x=><span key={x}>{x}</span>)}</aside><div className="product-main"><small>WORKSPACE / OVERVIEW</small><h4>{title}</h4>{puzzle?<div className="product-puzzle">{[1,2,3,4,5,6,7,8,9,10,11,12,13,15,14,0].map(n=><b key={n}>{n||''}</b>)}</div>:map?<svg viewBox="0 0 240 125" className="product-map"><rect width="240" height="125" fill="#e4eee5"/>{Array.from({length:9},(_,i)=><path key={i} d={'M'+i*30+' 0 L'+(i*30-50)+' 125 M0 '+i*18+' L240 '+(i*18-20)} stroke="white" strokeWidth="5"/>)}<path d="M20 100 L65 55 120 75 175 25 220 50" fill="none" stroke={accent} strokeWidth="4"/>{[ [65,55],[120,75],[175,25]].map(([x,y])=><circle key={x} cx={x} cy={y} r="6" fill={accent} stroke="white" strokeWidth="2"/>)}</svg>:code?<pre className="product-code">{'// '+title+'\n'+rows.join('\n')+'\n✓ Build successful'}</pre>:audio?<div className="product-wave">{Array.from({length:48},(_,i)=><i key={i} style={{height:Math.round(12+Math.abs(Math.sin(i*1.7)*Math.cos(i*.23))*85)+'%'}}/>)}</div>:payment?<div className="product-payment"><b>Payment details</b><div>•••• •••• •••• 4242</div><div>MM / YY　　CVC</div><strong>Continue securely</strong></div>:market?<svg viewBox="0 0 240 125" className="product-market">{Array.from({length:24},(_,i)=>{const y=Math.round(85-i*2+Math.sin(i*1.7)*16);return <g key={i} stroke={i%3?'#28b68a':'#e36777'}><path d={'M'+(i*10+5)+' '+(y-12)+'v28'}/><rect x={i*10+2} y={y} width="6" height="12" fill="currentColor"/></g>})}</svg>:<div className="product-cards">{rows.map((x,i)=><div key={x}><i>{['01','02','03'][i]}</i><b>{x}</b><span>View details</span></div>)}</div>}<div className="product-rows">{rows.map(x=><div key={x}><i/><span>{x}</span><b>●</b></div>)}</div></div></div></div><small>Illustrative product mockup</small></div>;
}

import { useState, useEffect, useRef } from "react";

const ALL_BANDS=["Megadeth","Slipknot","Metallica","Oasis","Avenged Sevenfold","Iron Maiden","System of a Down","Soda Stereo","Los Redondos","Arctic Monkeys","Sumo","Tool","Pearl Jam","Nirvana","Gojira","Divididos"];
const INSTRUMENTS=["Guitarra","Bajo","Batería","Voz","Teclado"];
const MODES=[{id:"citas",label:"🔥 Citas"},{id:"recis",label:"🤘 Ir a Recis"},{id:"banda",label:"🎸 Armar Banda"}];

const INITIAL_PROFILES=[
{id:1,name:"Cami",age:26,barrio:"Palermo",emoji:"🎸",grad:["#e11d48","#7c3aed"],bands:["Metallica","Iron Maiden","Megadeth","Soda Stereo"],song:"Fade to Black",artist:"Metallica",reci:"Iron Maiden / Megadeth",modes:["citas","recis","banda"],instr:"Guitarra",level:"Avanzada",goal:"Banda estable",bio:"Guitarrista de sótano. Si me decís que Kirk es mejor que Hetfield, hablamos.",likesYou:true},
{id:2,name:"Nico",age:29,barrio:"Villa Crespo",emoji:"🤘",grad:["#f97316","#e11d48"],bands:["Slipknot","System of a Down","Gojira","Tool"],song:"Spiders",artist:"System of a Down",reci:"Slipknot en Buenos Aires",modes:["citas","recis"],bio:"Pogo, birra tibia y cero dramas. Busco cómplice de recis.",likesYou:true},
{id:3,name:"Lu",age:24,barrio:"Caballito",emoji:"🥁",grad:["#7c3aed","#2563eb"],bands:["Avenged Sevenfold","Metallica","Nirvana","Pearl Jam"],song:"Nightmare",artist:"Avenged Sevenfold",reci:"Avenged Sevenfold",modes:["banda","recis"],instr:"Batería",level:"Intermedia",goal:"Zapar",bio:"Batera con doble pedal y poca paciencia. Busco guitarras que no lleguen tarde.",likesYou:false},
{id:4,name:"Fede",age:31,barrio:"Belgrano",emoji:"🎤",grad:["#06b6d4","#7c3aed"],bands:["Oasis","Arctic Monkeys","Soda Stereo","Sumo"],song:"Champagne Supernova",artist:"Oasis",reci:"Oasis / Arctic Monkeys",modes:["citas","recis"],bio:"Indie con corazón de britpop. Canto en la ducha y en el auto.",likesYou:true},
{id:5,name:"Maru",age:27,barrio:"Palermo",emoji:"🎹",grad:["#ec4899","#7c3aed"],bands:["Soda Stereo","Tool","Gojira","Pearl Jam"],song:"Persiana Americana",artist:"Soda Stereo",reci:"Tool",modes:["banda","citas"],instr:"Teclado",level:"Avanzada",goal:"Covers",bio:"Teclados y sintes. Armo una banda de covers de rock nacional con toque pesado.",likesYou:true},
{id:6,name:"Tomi",age:23,barrio:"Villa Crespo",emoji:"🎸",grad:["#e11d48","#f59e0b"],bands:["Megadeth","Iron Maiden","Metallica","Divididos"],song:"Hangar 18",artist:"Megadeth",reci:"Megadeth / Iron Maiden",modes:["banda","recis"],instr:"Bajo",level:"Intermedia",goal:"Banda estable",bio:"Bajista con púa y mala fama. Ensayo en Caballito los jueves.",likesYou:false},
{id:7,name:"Sofi",age:28,barrio:"Belgrano",emoji:"🖤",grad:["#334155","#e11d48"],bands:["System of a Down","Slipknot","Los Redondos","Nirvana"],song:"Aerials",artist:"System of a Down",reci:"Cualquier cosa con pogo",modes:["citas","recis"],bio:"Voy sola a todos los recis y vuelvo con diez amigos. Sumate.",likesYou:true},
{id:8,name:"Dani",age:33,barrio:"Caballito",emoji:"🎤",grad:["#8b5cf6","#e11d48"],bands:["Metallica","Avenged Sevenfold","Iron Maiden","Sumo"],song:"Master of Puppets",artist:"Metallica",reci:"Iron Maiden / Megadeth / Oasis",modes:["banda","citas"],instr:"Voz",level:"Avanzada",goal:"Banda estable",bio:"Cantante buscando banda seria de heavy. Sin egos, con ensayo semanal.",likesYou:true}
];

const INITIAL_ME={name:"Vos",barrio:"Palermo",mode:"citas",bands:["Megadeth","Metallica","Oasis","Iron Maiden"],plays:false,instr:"Guitarra",link:"",playlists:[]};
const MOCK_PLAYLISTS={1:[{name:"Riffs de sótano",url:"https://open.spotify.com/search/riffs%20heavy%20metal"}],2:[{name:"Pogo total",url:"https://open.spotify.com/search/nu%20metal"}],4:[{name:"Britpop de domingo",url:"https://open.spotify.com/search/britpop"}],5:[{name:"Rock nacional pesado",url:"https://open.spotify.com/search/rock%20nacional"}],7:[{name:"Para ir al reci",url:"https://open.spotify.com/search/alternative%20metal"}],8:[{name:"Heavy clásico",url:"https://open.spotify.com/search/heavy%20metal%20cl%C3%A1sico"}]};
const ICEBREAKERS=["¿Sale birra antes del próximo reci?","Tremendo top de bandas, ¿qué instrumento tocás?","Pasame tu IG"];
const REPLIES=["Jajaja dale, me sumo 🤘","Uf, buenísimo. ¿Qué tema te tiene loco últimamente?","Mi IG es @riff.demo, pasame el tuyo","Totalmente, ¿vamos juntos al próximo reci?","Tremendo gusto el tuyo 🔥"];

const compat=(p,me)=>{const s=p.bands.filter(b=>me.bands.includes(b)).length;return Math.min(99,35+s*16+(p.barrio===me.barrio?4:0));};

const parseLink=(u)=>{u=(u||"").trim();let m=u.match(/open\.spotify\.com\/(?:intl-[a-z-]+\/)?(track|playlist|album|artist|episode|show)\/([A-Za-z0-9]+)/);
  if(m)return{kind:"spotify",src:`https://open.spotify.com/embed/${m[1]}/${m[2]}`,h:m[1]==="track"?80:152};
  m=u.match(/youtu\.be\/([\w-]{11})/)||u.match(/youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/)([\w-]{11})/);
  if(m)return{kind:"youtube",src:`https://www.youtube.com/embed/${m[1]}`,h:160};
  m=u.match(/youtube\.com\/playlist\?(?:.*&)?list=([\w-]+)/);
  if(m)return{kind:"youtube",src:`https://www.youtube.com/embed/videoseries?list=${m[1]}`,h:160};
  return null;};
const linkify=(t)=>t.split(/(https?:\/\/\S+)/g).map((s,i)=>/^https?:\/\//.test(s)?<a key={i} href={s} target="_blank" rel="noopener noreferrer" className="underline">{s.length>34?s.slice(0,34)+"…":s}</a>:s);
function Embed({url}){const l=parseLink(url);if(!l)return null;
  return(<div className="space-y-1" onPointerDown={e=>e.stopPropagation()}><iframe src={l.src} width="100%" height={l.h} allow="autoplay; encrypted-media; clipboard-write" loading="lazy" style={{border:0,borderRadius:12}}/><a href={url} target="_blank" rel="noopener noreferrer" className="text-xs text-violet-300">Abrir en {l.kind==="spotify"?"Spotify":"YouTube"} ↗</a></div>);}

function Player({song,artist}){
  const [on,setOn]=useState(false);const [t,setT]=useState(0);
  useEffect(()=>{if(!on)return;const i=setInterval(()=>setT(x=>x>=100?0:x+2),300);return()=>clearInterval(i);},[on]);
  return(<div className="glass rounded-xl p-2 flex items-center gap-2" onPointerDown={e=>e.stopPropagation()}>
    <button onClick={()=>setOn(!on)} className="w-8 h-8 rounded-full bg-rose-600 text-white text-sm flex-none">{on?"❚❚":"▶"}</button>
    <div className="flex-1 min-w-0"><div className="text-xs text-white truncate">{song} <span className="text-zinc-400">· {artist}</span></div>
    <div className="h-1 bg-white/10 rounded mt-1"><div className="h-1 bg-violet-500 rounded" style={{width:t+"%",transition:"width .3s linear"}}/></div></div>
  </div>);
}

function Card({p,me,exit,onSwipe}){
  const [dx,setDx]=useState(0);const sx=useRef(null);
  const x=exit==="like"?600:exit==="pass"?-600:dx;
  const pct=compat(p,me);const pls=p.playlists||MOCK_PLAYLISTS[p.id]||[];
  return(<div className="absolute inset-0 glass rounded-3xl overflow-hidden flex flex-col select-none touch-none"
    style={{transform:`translateX(${x}px) rotate(${x/20}deg)`,transition:sx.current===null?"transform .3s":"none",opacity:exit?0:1}}
    onPointerDown={e=>{sx.current=e.clientX;e.currentTarget.setPointerCapture(e.pointerId);}}
    onPointerMove={e=>{if(sx.current!==null)setDx(e.clientX-sx.current);}}
    onPointerUp={()=>{const d=dx;sx.current=null;if(Math.abs(d)>110)onSwipe(d>0?"like":"pass");else setDx(0);}}>
    <div className="relative h-40 flex-none flex items-center justify-center text-6xl" style={{background:`linear-gradient(135deg,${p.grad[0]},${p.grad[1]})`}}>
      {p.emoji}
      <span className="absolute top-3 right-3 bg-black/60 text-rose-300 text-xs font-bold px-3 py-1 rounded-full">{pct}% Match Musical</span>
      {dx>40&&<span className="absolute top-3 left-3 border-2 border-emerald-400 text-emerald-400 font-black px-2 rounded rotate-[-12deg]">RIFF</span>}
      {dx<-40&&<span className="absolute top-3 left-3 border-2 border-zinc-300 text-zinc-300 font-black px-2 rounded rotate-[-12deg]">NOPE</span>}
    </div>
    <div className="p-4 flex-1 overflow-y-auto noscroll space-y-3">
      <div><div className="text-xl font-bold text-white">{p.name}, {p.age}</div><div className="text-xs text-zinc-400">📍 {p.barrio}</div></div>
      <p className="text-sm text-zinc-300">{p.bio}</p>
      <div className="flex flex-wrap gap-1.5">{p.bands.map(b=>{const c=me.bands.includes(b);return <span key={b} className={"text-xs px-2 py-1 rounded-full "+(c?"bg-rose-600 text-white font-semibold":"bg-white/10 text-zinc-300")}>{c?"★ ":""}{b}</span>;})}</div>
      {p.link&&parseLink(p.link)?<Embed url={p.link}/>:<Player song={p.song} artist={p.artist}/>}
      {pls.length>0&&<div onPointerDown={e=>e.stopPropagation()} className="text-xs text-zinc-400">🎧 Playlists: {pls.map(pl=><a key={pl.name} href={pl.url} target="_blank" rel="noopener noreferrer" className="inline-block ml-1 mb-1 px-2 py-1 rounded-full bg-white/10 text-violet-300">{pl.name}</a>)}</div>}
      <div className="text-xs text-zinc-400">🎟️ Próximo reci: <span className="text-violet-300">{p.reci}</span></div>
      {p.instr&&<div className="glass rounded-xl p-2 text-xs text-zinc-300">🎸 <b className="text-white">{p.instr}</b> · {p.level} · Busca: {p.goal}</div>}
    </div>
  </div>);
}

function Explore({me,matches,addMatch}){
  const [mode,setMode]=useState(me.mode);
  const [seen,setSeen]=useState([]);
  const [exit,setExit]=useState(null);
  const [fil,setFil]=useState(null);
  const [showF,setShowF]=useState(false);
  const [celebr,setCelebr]=useState(null);
  const deck=INITIAL_PROFILES.filter(p=>p.modes.includes(mode)&&!seen.includes(p.id)&&(!fil||p.bands.includes(fil)||p.instr===fil)).sort((a,b)=>compat(b,me)-compat(a,me));
  const cur=deck[0];
  const act=(type)=>{if(!cur||exit)return;setExit(type==="pass"?"pass":"like");
    setTimeout(()=>{setExit(null);setSeen(s=>[...s,cur.id]);
      if(type==="super"){addMatch(cur,"⚡ Super-Riff: vi que compartimos buenos gustos, ¿charlamos?");setCelebr(cur);}
      else if(type==="like"&&cur.likesYou){addMatch(cur);setCelebr(cur);}
    },280);};
  return(<div className="flex flex-col h-full">
    <div className="flex gap-1 p-2 flex-none">{MODES.map(m=><button key={m.id} onClick={()=>setMode(m.id)} className={"flex-1 text-xs py-2 rounded-full font-semibold "+(mode===m.id?"bg-rose-600 text-white":"glass text-zinc-300")}>{m.label}</button>)}
      <button onClick={()=>setShowF(!showF)} className="glass rounded-full px-3 text-sm">⚙️</button></div>
    {showF&&<div className="flex flex-wrap gap-1 px-2 pb-2 flex-none">{["Todos",...INSTRUMENTS,"Metallica","Oasis","Slipknot"].map(f=><button key={f} onClick={()=>setFil(f==="Todos"?null:f)} className={"text-xs px-2 py-1 rounded-full "+((fil===f||(!fil&&f==="Todos"))?"bg-violet-600 text-white":"bg-white/10 text-zinc-300")}>{f}</button>)}</div>}
    <div className="flex-1 relative mx-3 mb-2 min-h-0">
      {cur?<Card key={cur.id} p={cur} me={me} exit={exit} onSwipe={act}/>:<div className="h-full flex items-center justify-center text-center text-zinc-400 text-sm p-6">No quedan perfiles en este modo 🎶<br/>Probá otro modo o sacá los filtros.</div>}
    </div>
    <div className="flex justify-center gap-5 pb-3 flex-none">
      <button onClick={()=>act("pass")} className="w-14 h-14 rounded-full glass text-2xl text-zinc-300">✕</button>
      <button onClick={()=>act("super")} className="w-14 h-14 rounded-full glass text-2xl text-violet-400">⚡</button>
      <button onClick={()=>act("like")} className="w-14 h-14 rounded-full bg-rose-600 text-2xl">🤘</button>
    </div>
    {celebr&&<div className="absolute inset-0 z-20 bg-black/80 flex items-center justify-center p-6" onClick={()=>setCelebr(null)}>
      <div className="pop glass rounded-3xl p-8 text-center w-full"><div className="text-6xl mb-2">🎸🤘</div><div className="text-2xl font-black text-rose-500">¡Es un Match!</div>
      <p className="text-zinc-300 text-sm mt-2">Vos y {celebr.name} comparten {celebr.bands.filter(b=>me.bands.includes(b)).length} bandas.</p>
      <button className="mt-4 bg-rose-600 text-white px-5 py-2 rounded-full text-sm font-semibold">Seguir explorando</button></div></div>}
  </div>);
}

function Chat({m,me,onBack,send}){
  const [txt,setTxt]=useState("");const end=useRef();
  useEffect(()=>{end.current&&end.current.scrollIntoView();},[m.msgs.length]);
  const go=(t)=>{if(!t.trim())return;send(m.p.id,t);setTxt("");};
  return(<div className="flex flex-col h-full">
    <div className="flex items-center gap-2 p-3 glass flex-none"><button onClick={onBack} className="text-zinc-300">←</button><span className="text-xl">{m.p.emoji}</span><b className="text-white">{m.p.name}</b></div>
    <div className="flex-1 overflow-y-auto p-3 space-y-2 noscroll">{m.msgs.map((x,i)=><div key={i} className={"max-w-[80%] text-sm px-3 py-2 rounded-2xl "+(x.me?"ml-auto bg-rose-600 text-white":"bg-white/10 text-zinc-200")}>{linkify(x.t)}</div>)}<div ref={end}/></div>
    <div className="flex gap-1 overflow-x-auto noscroll px-2 flex-none">{ICEBREAKERS.map(i=><button key={i} onClick={()=>go(i)} className="text-xs whitespace-nowrap glass rounded-full px-3 py-1 text-violet-300">{i}</button>)}{me.playlists.map((pl,i)=><button key={"pl"+i} onClick={()=>go("🎧 Mi playlist: "+pl.name+" "+pl.url)} className="text-xs whitespace-nowrap glass rounded-full px-3 py-1 text-rose-300">🎧 {pl.name}</button>)}</div>
    <div className="flex gap-2 p-2 flex-none"><input value={txt} onChange={e=>setTxt(e.target.value)} onKeyDown={e=>e.key==="Enter"&&go(txt)} placeholder="Escribí un mensaje…" className="flex-1 bg-white/10 rounded-full px-4 py-2 text-sm text-white outline-none"/><button onClick={()=>go(txt)} className="bg-rose-600 rounded-full px-4 text-white">➤</button></div>
  </div>);
}

function Matches({matches,me,send}){
  const [open,setOpen]=useState(null);
  const m=matches.find(x=>x.p.id===open);
  if(m)return <Chat m={m} me={me} onBack={()=>setOpen(null)} send={send}/>;
  return(<div className="p-3 space-y-2 overflow-y-auto h-full noscroll"><h2 className="text-lg font-bold text-white">Matches &amp; Chat</h2>
    {matches.length===0&&<p className="text-sm text-zinc-400">Todavía no hay matches. Dale 🤘 o ⚡ en Explorar.</p>}
    {matches.map(x=><button key={x.p.id} onClick={()=>setOpen(x.p.id)} className="glass rounded-2xl p-3 w-full flex items-center gap-3 text-left">
      <span className="w-11 h-11 rounded-full flex items-center justify-center text-xl flex-none" style={{background:`linear-gradient(135deg,${x.p.grad[0]},${x.p.grad[1]})`}}>{x.p.emoji}</span>
      <span className="min-w-0"><b className="text-white block">{x.p.name}</b><span className="text-xs text-zinc-400 truncate block">{x.msgs.length?x.msgs[x.msgs.length-1].t:"¡Rompé el hielo!"}</span></span></button>)}
  </div>);
}

function Profile({me,setMe}){
  const [d,setD]=useState(me);const [ok,setOk]=useState(false);const [pn,setPn]=useState("");const [pu,setPu]=useState("");
  const syncPl=(np)=>{setD(x=>({...x,playlists:np}));setMe(m=>({...m,playlists:np}));};
  const addPl=()=>{if(!/^https?:\/\//.test(pu.trim()))return;syncPl([...d.playlists,{name:pn.trim()||"Mi playlist",url:pu.trim()}]);setPn("");setPu("");};
  const delPl=(i)=>syncPl(d.playlists.filter((_,j)=>j!==i));
  const tog=b=>setD(x=>({...x,bands:x.bands.includes(b)?x.bands.filter(y=>y!==b):[...x.bands,b]}));
  const inp="w-full bg-white/10 rounded-xl px-3 py-2 text-sm text-white outline-none";
  return(<div className="p-4 space-y-3 overflow-y-auto h-full noscroll"><h2 className="text-lg font-bold text-white">Mi Perfil</h2>
    <label className="block text-xs text-zinc-400">Nombre<input className={inp} value={d.name} onChange={e=>setD({...d,name:e.target.value})}/></label>
    <label className="block text-xs text-zinc-400">Barrio<select className={inp} value={d.barrio} onChange={e=>setD({...d,barrio:e.target.value})}>{["Palermo","Belgrano","Caballito","Villa Crespo","Almagro","San Telmo"].map(b=><option key={b} className="bg-zinc-900">{b}</option>)}</select></label>
    <label className="block text-xs text-zinc-400">Modo activo<select className={inp} value={d.mode} onChange={e=>setD({...d,mode:e.target.value})}>{MODES.map(m=><option key={m.id} value={m.id} className="bg-zinc-900">{m.label}</option>)}</select></label>
    <div><div className="text-xs text-zinc-400 mb-1">Tus bandas ({d.bands.length})</div><div className="flex flex-wrap gap-1.5">{ALL_BANDS.map(b=><button key={b} onClick={()=>tog(b)} className={"text-xs px-2 py-1 rounded-full "+(d.bands.includes(b)?"bg-rose-600 text-white":"bg-white/10 text-zinc-300")}>{b}</button>)}</div></div>
    <label className="block text-xs text-zinc-400">Tu himno (link de Spotify o YouTube)<input className={inp} placeholder="https://open.spotify.com/track/… o https://youtu.be/…" value={d.link} onChange={e=>setD({...d,link:e.target.value})}/></label>
    {d.link&&(parseLink(d.link)?<Embed url={d.link}/>:<p className="text-xs text-amber-400">No reconozco ese link. Probá con uno de Spotify o YouTube.</p>)}
    <div className="space-y-2"><div className="text-xs text-zinc-400">Mis playlists (se comparten por chat y se ven en tu perfil)</div>
      {d.playlists.map((pl,i)=><div key={i} className="glass rounded-xl p-2 flex items-center gap-2 text-sm text-zinc-200"><span className="flex-1 truncate">🎧 {pl.name}</span><button onClick={()=>delPl(i)} className="text-zinc-400">✕</button></div>)}
      <input className={inp} placeholder="Nombre de la playlist" value={pn} onChange={e=>setPn(e.target.value)}/>
      <input className={inp} placeholder="Link (Spotify o YouTube)" value={pu} onChange={e=>setPu(e.target.value)}/>
      <button onClick={addPl} className="w-full glass rounded-full py-2 text-sm text-violet-300">+ Agregar playlist</button></div>
    <label className="flex items-center gap-2 text-sm text-zinc-200"><input type="checkbox" checked={d.plays} onChange={e=>setD({...d,plays:e.target.checked})}/> Toco un instrumento</label>
    {d.plays&&<select className={inp} value={d.instr} onChange={e=>setD({...d,instr:e.target.value})}>{INSTRUMENTS.map(i=><option key={i} className="bg-zinc-900">{i}</option>)}</select>}
    <button onClick={()=>{setMe(d);setOk(true);setTimeout(()=>setOk(false),1500);}} className="w-full bg-rose-600 text-white rounded-full py-2 font-semibold">{ok?"¡Guardado! ✔":"Guardar cambios"}</button>
  </div>);
}

function App(){
  const [tab,setTab]=useState("explore");
  const [me,setMe]=useState(INITIAL_ME);
  const [matches,setMatches]=useState([]);
  const addMatch=(p,first)=>setMatches(ms=>ms.find(x=>x.p.id===p.id)?ms:[...ms,{p,msgs:first?[{me:true,t:first}]:[]}]);
  const send=(id,t)=>{setMatches(ms=>ms.map(x=>x.p.id===id?{...x,msgs:[...x.msgs,{me:true,t}]}:x));
    setTimeout(()=>setMatches(ms=>ms.map(x=>x.p.id===id?{...x,msgs:[...x.msgs,{me:false,t:REPLIES[Math.floor(Math.random()*REPLIES.length)]}]}:x)),900);};
  const nav=[["explore","🔥","Explorar"],["matches","💬","Matches"],["profile","👤","Perfil"]];
  return(<div className="h-full flex justify-center bg-[#09090b]"><div className="relative w-full max-w-[430px] h-full flex flex-col" style={{background:"radial-gradient(circle at 20% 0%,rgba(124,58,237,.18),transparent 50%),#09090b"}}>
    <header className="text-center py-2 flex-none"><span className="font-black text-lg tracking-tight text-white">Riff<span className="text-rose-500">Match</span></span></header>
    <main className="flex-1 min-h-0 relative">
      {tab==="explore"&&<Explore me={me} matches={matches} addMatch={addMatch}/>}
      {tab==="matches"&&<Matches matches={matches} me={me} send={send}/>}
      {tab==="profile"&&<Profile me={me} setMe={setMe}/>}
    </main>
    <nav className="flex flex-none glass border-t border-white/10">{nav.map(([id,ic,l])=><button key={id} onClick={()=>setTab(id)} className={"flex-1 py-2 text-xs "+(tab===id?"text-rose-500 font-bold":"text-zinc-400")}><div className="text-lg">{ic}{id==="matches"&&matches.length>0&&<sup className="text-[10px] text-violet-400"> {matches.length}</sup>}</div>{l}</button>)}</nav>
  </div></div>);
}
export default App;

import {useState,useRef,useEffect,Component} from 'react';import {waDisplay} from './config';
const SR=typeof window!=='undefined'&&(window.SpeechRecognition||window.webkitSpeechRecognition),TTS=typeof window!=='undefined'&&'speechSynthesis' in window;
const GO=/\[\[go:(\w+)\]\]/;const clean=t=>t.replace(GO,'').replace(/[*_#`>]/g,'').replace(/\s+/g,' ').trim();
class Safe extends Component{state={e:null};static getDerivedStateFromError(e){return{e:String(e&&e.stack||e).slice(0,300)}}render(){return this.state.e?<div className="ai"><div className="aibox" style={{height:'auto',padding:12,fontSize:'.8rem'}}><b>Assistant error</b><p style={{wordBreak:'break-word'}}>{this.state.e}</p><button className="btn" onClick={()=>this.setState({e:null})}>Try again</button></div></div>:this.props.children}}
export default function Assistant(p){return <Safe><Inner {...p}/></Safe>}
function Inner({mode}){const[o,setO]=useState(false),[m,setM]=useState([{role:'model',text:mode==='admin'?'Need help finding something in the dashboard?':'Wah gwaan! Ask me about our oils, soaps or how to order.'}]),[t,setT]=useState(''),[b,setB]=useState(false),[listen,setL]=useState(false),[voice,setV]=useState(false),end=useRef(),rec=useRef();
 useEffect(()=>{end.current?.scrollIntoView()},[m,o]);
 useEffect(()=>{if(!o&&TTS)speechSynthesis.cancel();if(!o)rec.current?.stop()},[o]);
 const say=x=>{try{if(!voice||!TTS)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(clean(x));u.lang='en-US';speechSynthesis.speak(u)}catch{}};
 async function ask(text){text=text.trim();if(!text||b)return;const n=[...m,{role:'user',text}];setM(n);setT('');setB(true);let reply;
  try{const r=await fetch(import.meta.env.VITE_ASSISTANT_URL,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({messages:n.slice(1),mode,wa:waDisplay()})});reply=(await r.json()).reply}
  catch{reply='I am offline right now. WhatsApp us on '+waDisplay()+'.'}
  if(typeof reply!=='string'||!reply.trim())reply='Sorry, I could not answer that. WhatsApp us on '+waDisplay()+'.';
  setM([...n,{role:'model',text:reply}]);setB(false);say(reply)}
 const send=e=>{e.preventDefault();ask(t)};
 function mic(){if(listen){rec.current?.stop();return}if(TTS)speechSynthesis.cancel();const r=new SR();r.lang='en-US';r.interimResults=true;r.continuous=false;rec.current=r;let fin='';
  r.onresult=e=>{let x='';for(const c of e.results)x+=c[0].transcript;fin=x;setT(x)};
  r.onend=()=>{setL(false);if(fin.trim()){setV(true);ask(fin)}};r.onerror=()=>setL(false);setL(true);r.start()}
 return <div className="ai">{o&&<div className="aibox"><div className="aihead">{mode==='admin'?'Admin guide':"Ask Emelia's"}<span>{TTS&&<button onClick={()=>{if(voice)speechSynthesis.cancel();setV(!voice)}} aria-label={voice?'Mute voice replies':'Turn on voice replies'} aria-pressed={voice}>{voice?'🔊':'🔇'}</button>}<button onClick={()=>setO(false)} aria-label="Close">×</button></span></div>
 <div className="aimsg">{m.map((x,i)=>{const g=String(x.text).match(GO);return <p key={i} className={x.role}>{String(x.text).replace(GO,'').trim()}{g&&<button type="button" className="aigo" onClick={()=>{window.dispatchEvent(new CustomEvent('admin-go',{detail:g[1]}));setO(false)}}>Go to {g[1]} →</button>}</p>})}{b&&<p className="model">…</p>}<div ref={end}/></div>
 <form onSubmit={send}>{SR&&<button type="button" className={'aimic'+(listen?' on':'')} onClick={mic} aria-label={listen?'Stop listening':'Speak'}>🎤</button>}<input value={t} onChange={e=>setT(e.target.value)} placeholder={listen?'Listening…':'Type or tap the mic'}/><button>Send</button></form></div>}
 <button className="aifab" onClick={()=>setO(!o)} aria-label="Open assistant">🌿</button></div>}

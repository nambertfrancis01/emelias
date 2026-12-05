import {useState,useRef,useEffect} from 'react';
export default function Assistant({mode}){const[o,setO]=useState(false),[m,setM]=useState([{role:'model',text:mode==='admin'?'Need help finding something in the dashboard?':'Wah gwaan! Ask me about our oils, soaps or how to order.'}]),[t,setT]=useState(''),[b,setB]=useState(false),end=useRef();
 useEffect(()=>end.current?.scrollIntoView(),[m,o]);
 async function send(e){e.preventDefault();if(!t.trim()||b)return;const n=[...m,{role:'user',text:t}];setM(n);setT('');setB(true);
  try{const r=await fetch(import.meta.env.VITE_ASSISTANT_URL,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({messages:n.slice(1),mode})});setM([...n,{role:'model',text:(await r.json()).reply}])}
  catch{setM([...n,{role:'model',text:'I am offline right now. WhatsApp us on 876-394-0066.'}])}setB(false)}
 return <div className="ai">{o&&<div className="aibox"><div className="aihead">{mode==='admin'?'Admin guide':"Ask Emelia's"}<button onClick={()=>setO(false)} aria-label="Close">×</button></div>
 <div className="aimsg">{m.map((x,i)=><p key={i} className={x.role}>{x.text}</p>)}{b&&<p className="model">…</p>}<div ref={end}/></div>
 <form onSubmit={send}><input value={t} onChange={e=>setT(e.target.value)} placeholder="Type a question"/><button>Send</button></form></div>}
 <button className="aifab" onClick={()=>setO(!o)} aria-label="Open assistant">🌿</button></div>}

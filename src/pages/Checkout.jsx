import {useState} from 'react';import {Link,useNavigate} from 'react-router-dom';
import {addDoc,collection,serverTimestamp} from 'firebase/firestore';import {db} from '../firebase';
import {wa,clp,cl,jmd,useCol,imgLink} from '../config';import {useCart} from '../cart';import {Price,useRates,fxStr} from '../money';
const PARISHES=['Kingston','St. Andrew','St. Thomas','Portland','St. Mary','St. Ann','Trelawny','St. James','Hanover','Westmoreland','St. Elizabeth','Manchester','Clarendon','St. Catherine'];
const BLANK={name:'',phone:'',email:'',address:'',parish:'Westmoreland',notes:''};
const FALLBACK={id:'arrange',name:'Delivery or pickup arranged on WhatsApp',cost:0,est:'We will confirm any cost with you'};
async function copy(t){try{await navigator.clipboard.writeText(t);return true}catch{const a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;opacity:0';document.body.appendChild(a);a.select();let ok=false;try{ok=document.execCommand('copy')}catch{}a.remove();return ok}}
function CopyBtn({v,label='Copy'}){const[s,set]=useState(false);return <button type="button" className="cp" onClick={async()=>{if(await copy(v)){set(true);setTimeout(()=>set(false),1500)}}}>{s?'Copied ✓':label}</button>}
const CopyRow=({l,v,show})=><div className="crow"><span><small>{l}</small><b>{show||v}</b></span><CopyBtn v={v}/></div>;
const Thumb=({p})=><div className="th">{p.image?<img src={clp(p.image,120)} alt="" loading="lazy"/>:<i style={{background:p.tone||'#1f7a3a'}}/>}</div>;
export function Cart(){const{items,setQty,subtotal}=useCart();
 if(!items.length)return <section className="wrap co"><h1>Your cart</h1><p>Your cart is empty.</p><Link className="btn" to="/shop">Browse the shop</Link></section>;
 return <section className="wrap co"><h1>Your cart</h1>
 {items.map(x=><div className="ci" key={x.id}><Thumb p={x}/><div className="cm"><b>{x.name}</b><small>{x.size}</small>{x.inc?.length>0&&<small>Includes: {x.inc.join(' + ')}</small>}<span><Price n={x.price}/></span></div>
  <div className="qty"><button aria-label="Less" onClick={()=>setQty(x.id,x.qty-1)}>−</button><b>{x.qty}</b><button aria-label="More" onClick={()=>setQty(x.id,x.qty+1)}>+</button></div></div>)}
 <div className="tot"><span>Subtotal</span><b><Price n={subtotal}/></b></div><p className="note">Shipping is added at checkout.</p>
 <div className="cta"><Link className="btn" to="/checkout">Checkout</Link><Link className="btn ghost" to="/shop">Keep shopping</Link></div></section>}
export function Checkout(){const{items,subtotal,clear}=useCart(),ship=useCol('shipping'),nav=useNavigate(),
 [f,sF]=useState(()=>{try{return{...BLANK,...JSON.parse(localStorage.getItem('eo_cust'))}}catch{return BLANK}}),[sid,sS]=useState(null),[busy,sB]=useState(false),[err,sE]=useState('');
 if(!items.length)return <section className="wrap co"><h1>Checkout</h1><p>Your cart is empty.</p><Link className="btn" to="/shop">Browse the shop</Link></section>;
 if(ship===null)return <p className="pad">Loading…</p>;
 const act=ship.filter(s=>s.active!==false).sort((a,b)=>(+a.cost||0)-(+b.cost||0)),list=act.length?act:[FALLBACK],sh=list.find(x=>x.id===sid)||list[0],cost=+sh.cost||0,total=subtotal+cost,set=k=>e=>sF({...f,[k]:e.target.value});
 const go=async e=>{e.preventDefault();sE('');if(f.phone.replace(/\D/g,'').length<7)return sE('Please enter a valid phone number.');sB(true);
  try{const no='EO-'+Date.now().toString(36).toUpperCase().slice(-6),base={no,items:items.map(({id,name,size,price,qty,inc,image})=>({id,name,size,price,qty,inc:inc||[],image:image||''})),subtotal,shipping:{id:sh.id,name:sh.name,cost},total,customer:{name:f.name.trim(),phone:f.phone.trim(),email:f.email.trim(),address:f.address.trim(),parish:f.parish,notes:f.notes.trim()},status:'new'};
   await addDoc(collection(db,'orders'),{...base,at:serverTimestamp()});
   try{localStorage.setItem('eo_last',JSON.stringify({...base,at:Date.now()}));localStorage.setItem('eo_cust',JSON.stringify(base.customer))}catch{}
   clear();nav('/order-placed')}catch{sE('Could not place your order. Check your connection and try again, or WhatsApp us.');sB(false)}};
 return <section className="wrap co"><h1>Checkout</h1><form onSubmit={go}>
 <h2>1. Your details</h2>
 <label className="fld">Full name<input value={f.name} onChange={set('name')} required autoComplete="name"/></label>
 <label className="fld">Phone (WhatsApp if possible)<input type="tel" value={f.phone} onChange={set('phone')} required autoComplete="tel"/></label>
 <label className="fld">Email (optional)<input type="email" value={f.email} onChange={set('email')} autoComplete="email"/></label>
 <label className="fld">Delivery address<input value={f.address} onChange={set('address')} required autoComplete="street-address"/></label>
 <label className="fld">Parish<select value={f.parish} onChange={set('parish')}>{PARISHES.map(p=><option key={p}>{p}</option>)}</select></label>
 <label className="fld">Notes (optional)<textarea rows="2" value={f.notes} onChange={set('notes')}/></label>
 <h2>2. Shipping</h2>
 <div className="ships">{list.map(s=><label key={s.id} className={'ship'+(s.id===sh.id?' on':'')}><input type="radio" name="ship" checked={s.id===sh.id} onChange={()=>sS(s.id)}/>
  {s.logo&&<img src={cl(s.logo,120)} alt="" height="36"/>}<span><b>{s.name}</b><small>{[s.est,s.note].filter(Boolean).join(' · ')}</small></span><em>{+s.cost?<Price n={s.cost}/>:'Free'}</em></label>)}</div>
 <h2>3. Summary</h2>
 <div className="sumbox">{items.map(x=><div key={x.id}><span>{x.qty} × {x.name} <small>{x.size}</small></span><b><Price n={x.qty*x.price}/></b></div>)}
  <div><span>Subtotal</span><b><Price n={subtotal}/></b></div><div><span>Shipping ({sh.name})</span><b>{cost?<Price n={cost}/>:'Free'}</b></div><div className="gt"><span>Total</span><b><Price n={total}/></b></div></div>
 <p className="note">You pay by bank transfer. The bank details appear after you place the order.</p>
 {err&&<p className="err">{err}</p>}<button className="btn" disabled={busy}>{busy?'Placing order…':'Place order · '+jmd(total)}</button></form></section>}
function Bank({b}){const tr=b.kind==='transfer',rows=(tr?(b.details||[]).map(d=>[d.label,d.value]):b.kind==='wallet'?[['Username',b.username],['Full name',b.fullName],['Email',b.email]]:[['Account name',b.acctName],['Account number',b.acctNo],['Account type',b.acctType],['Branch',b.branch],['Branch / transit no.',b.transit]]).filter(r=>r[0]&&r[1]),
 all=[b.bank,...(tr?['Services: '+(b.services||[]).map(s=>s.name).filter(Boolean).join(', ')]:[]),...rows.map(r=>r[0]+': '+r[1])].join('\n');
 return <div className="bank"><div className="bh">{!tr&&b.logo&&<img src={cl(b.logo,160)} alt="" height="40"/>}<b>{b.bank}</b></div>
 {tr&&<><p className="note">Send with any of these services:</p><div className="tlogos">{(b.services||[]).filter(s=>s.name||s.logo).map((s,i)=><span key={i} className="tl">{s.logo?<img src={cl(s.logo,200)} alt={s.name} height="38"/>:null}<small>{s.name}</small></span>)}</div></>}
 {rows.map(([l,v])=><CopyRow key={l+v} l={l} v={String(v)}/>)}{b.note&&<p className="note">{b.note}</p>}<CopyBtn v={all} label={tr?'Copy all details':'Copy all bank details'}/></div>}
export function Placed(){const banks=useCol('banks'),rates=useRates();let o=null;try{o=JSON.parse(localStorage.getItem('eo_last'))}catch{}
 if(!o)return <section className="wrap co"><h1>No recent order</h1><Link className="btn" to="/shop">Browse the shop</Link></section>;
 const bl=(banks||[]).filter(b=>b.active!==false),msg=[`Hi! I placed order ${o.no}.`,'',`Name: ${o.customer.name}`,`Phone: ${o.customer.phone}`,`Address: ${o.customer.address}, ${o.customer.parish}`,o.customer.notes?`Notes: ${o.customer.notes}`:'','','Items:',...o.items.map((x,n)=>[`${n+1}. ${x.qty} × ${x.name}${x.size?' ('+x.size+')':''} - ${jmd(x.qty*x.price)}`,x.inc?.length?`   Includes: ${x.inc.join(' + ')}`:'',imgLink(x.image)?`   ${imgLink(x.image)}`:''].filter(Boolean).join('\n')),'',`Shipping: ${o.shipping.name} - ${o.shipping.cost?jmd(o.shipping.cost):'Free'}`,`Total: ${jmd(o.total)}${fxStr(o.total,rates)?' (about '+fxStr(o.total,rates)+')':''}`,'','I am sending my payment proof now.'].filter((x,n,a)=>!(x===''&&(n===0||a[n-1]===''))).join('\n');
 return <section className="wrap co"><h1>Order {o.no} received ✓</h1><p>Thank you, {o.customer.name}! Pay by bank transfer, then send us the proof so we can ship your order.</p>
 <div className="pay"><h2>Pay by bank transfer</h2><CopyRow l="Amount to pay" v={Number(o.total).toFixed(2)} show={jmd(o.total)}/>{fxStr(o.total,rates)&&<p className="note">About {fxStr(o.total,rates)} at today's rates, for reference. Rates can change, so please send the J$ amount.</p>}<CopyRow l="Reference (put this in the transfer note)" v={o.no}/>
 {banks===null?<p>Loading bank details…</p>:bl.length?bl.map(b=><Bank key={b.id} b={b}/>):<p>We will send the bank details to you on WhatsApp.</p>}</div>
 <a className="btn" href={wa(msg)} target="_blank" rel="noreferrer">Send order &amp; payment proof on WhatsApp</a>
 <div className="sumbox">{o.items.map(x=><div key={x.id}><span>{x.qty} × {x.name} <small>{x.size}</small></span><b><Price n={x.qty*x.price}/></b></div>)}<div><span>Shipping ({o.shipping.name})</span><b>{o.shipping.cost?<Price n={o.shipping.cost}/>:'Free'}</b></div><div className="gt"><span>Total</span><b><Price n={o.total}/></b></div></div>
 <p className="note">Delivering to {o.customer.address}, {o.customer.parish}.</p><Link className="btn ghost" to="/shop">Continue shopping</Link></section>}

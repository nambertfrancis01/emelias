import {useState,useRef,useEffect} from 'react';import {createPortal} from 'react-dom';import {Link} from 'react-router-dom';
import {B,wa,cl,clp,jmd,useCol,DEFAULTS} from '../config';import {useCart} from '../cart';
const Bottle=({c,img})=>img?<img src={cl(img,500)} alt="" loading="lazy" className="bimg"/>:<svg viewBox="0 0 100 180" className="bsvg" aria-hidden><rect x="38" y="4" width="24" height="22" rx="4" fill="#1a1a1a"/><path d="M40 26h20l-2 14H42z" fill="#e8e3d0"/><rect x="18" y="40" width="64" height="132" rx="18" fill={c}/><rect x="26" y="74" width="48" height="62" rx="6" fill="#fbf6e6"/><path d="M40 112q10-22 20 0" stroke="#1f7a3a" strokeWidth="5" fill="none"/></svg>;
const F=[{k:'Hair',h:'Grow it back, naturally.',p:'Ayurvedic Hair Tonic',pr:'From J$1,600',c:'#1f7a3a',t:'Edges, bald spots, weak ends. Rosemary, coconut and aloe, made in small batches.'},
{k:'Skin',h:'Glow from the root.',p:'Kojic Acid Soap',pr:'Ask for price',c:'#c9871a',t:'Handcrafted with turmeric and coconut oil for brighter, softer skin.'},
{k:'Relief',h:'Ease it. Rub it. Move.',p:'Fusion Pain Relief Rub',pr:'J$1,500',c:'#b02a1a',t:'Ginger, mint and pepper for tired muscles and joints.'}];
export function Home({site}){const[i,s]=useState(0),r=useRef(),f=F[i],m=site.heroMobile,d=site.heroDesktop;
 const mv=e=>{const b=r.current.getBoundingClientRect();r.current.style.setProperty('--mx',((e.clientX-b.left)/b.width-.5).toFixed(2));r.current.style.setProperty('--my',((e.clientY-b.top)/b.height-.5).toFixed(2))};
 const prods=useCol('products');
 return <><section className="hero" ref={r} onPointerMove={mv} style={{'--tone':f.c}}>
 {(m||d)&&<picture><source media="(min-width:768px)" srcSet={d&&cl(d,1800)}/><img src={cl(m||d,800)} alt="" fetchpriority="high"/></picture>}
 <div className="leaf l1"/><div className="leaf l2"/><div className="leaf l3"/>
 <div className="hcopy"><img className="seal" src="/logo-240.png" width="96" height="96" alt="Emelia's Organic Products seal"/>
  <h1 key={i}>{f.h}</h1><p key={'p'+i}>{f.t}</p>
  <div className="cta"><a className="btn" href={wa(`Hi! I'd like to order the ${f.p}.`)} target="_blank" rel="noreferrer">Order on WhatsApp</a><Link className="btn ghost" to="/shop">See all products</Link></div>
  <div className="tabs" role="tablist">{F.map((x,n)=><button key={x.k} role="tab" aria-selected={n===i} className={n===i?'on':''} onClick={()=>s(n)}>{x.k}</button>)}</div></div>
 <div className="stage" key={'b'+i}><Bottle c={f.c}/><div className="tag"><b>{f.p}</b><span>{f.pr}</span></div></div></section>
 <section className="wrap"><h2>Fresh from the kitchen table</h2><Grid items={(prods&&prods.length?prods:DEFAULTS).slice(0,4)}/><Link className="btn" to="/shop">Browse everything</Link></section></>}
function Detail({p,onClose}){const{add}=useCart(),[ok,s]=useState(false),b=Array.isArray(p.benefits)?p.benefits:[],out=p.inStock===false;
 useEffect(()=>{const k=e=>{if(e.key==='Escape')onClose()},o=document.body.style.overflow;document.addEventListener('keydown',k);document.body.style.overflow='hidden';return()=>{document.removeEventListener('keydown',k);document.body.style.overflow=o}},[onClose]);
 return createPortal(<div className="dov" onClick={e=>{e.stopPropagation();onClose()}}><div className="dsh" role="dialog" aria-modal="true" aria-label={p.name} onClick={e=>e.stopPropagation()} onKeyDown={e=>e.stopPropagation()} style={{'--tone':p.tone||'#1f7a3a'}}>
 <button className="dx" aria-label="Close" onClick={onClose}>×</button>
 <div className="dpic">{p.image?<img src={clp(p.image,800)} alt={p.name}/>:<Bottle c={p.tone||'#1f7a3a'}/>}</div>
 <div className="dbody"><h2>{p.name}</h2>{p.size&&<small>{p.size}</small>}<b className="dpr">{p.price?jmd(p.price):'Ask for price'}</b>{p.desc&&<p>{p.desc}</p>}
  {b.length>0&&<><h3>Benefits</h3><ul className="ben">{b.map((x,i)=><li key={i}>{x}</li>)}</ul></>}
  <div className="cta">{out?<em>Sold out</em>:p.price?<button className="btn" onClick={()=>{add(p);s(true)}}>{ok?'Added ✓ Add another':'Add to cart'}</button>:<a className="btn" href={wa(`Hi! I'd like the ${p.name} (${p.size}).`)} target="_blank" rel="noreferrer">Ask on WhatsApp</a>}{ok&&<Link className="btn ghost" to="/cart" onClick={onClose}>View cart</Link>}</div></div></div></div>,document.body)}
function Card({p}){const{add}=useCart(),[ok,s]=useState(false),[open,setOpen]=useState(false),out=p.inStock===false,close=()=>setOpen(false);
 return <article className="card" role="button" tabIndex={0} aria-label={`${p.name}, view details`} onClick={()=>setOpen(true)} onKeyDown={e=>{if(e.target===e.currentTarget&&(e.key==='Enter'||e.key===' ')){e.preventDefault();setOpen(true)}}} style={{'--tone':p.tone||'#1f7a3a'}}><div className="pic">{p.image?<img src={clp(p.image,500)} alt={p.name} loading="lazy" className="pimg"/>:<Bottle c={p.tone||'#1f7a3a'}/>}{out&&<span className="sold">Sold out</span>}</div>
 <h3>{p.name}</h3><small>{p.size}</small><p>{p.desc}</p><div className="row"><b>{p.price?jmd(p.price):'Ask'}</b>{out?<em>Sold out</em>:p.price?<button className="add" onClick={e=>{e.stopPropagation();add(p);s(true);setTimeout(()=>s(false),1200)}}>{ok?'Added ✓':'Add to cart'}</button>:<a href={wa(`Hi! I'd like the ${p.name} (${p.size}).`)} onClick={e=>e.stopPropagation()} target="_blank" rel="noreferrer">Ask</a>}</div>
 <span className="more">Tap for details</span>{open&&<Detail p={p} onClose={close}/>}</article>}
const Grid=({items})=><div className="grid">{items.map(p=><Card key={p.id} p={p}/>)}</div>;
export function Shop(){const p=useCol('products'),[c,sc]=useState('All'),all=p&&p.length?p:DEFAULTS,cats=['All',...new Set(all.map(x=>x.cat).filter(Boolean))];
 return <section className="wrap"><h1>Shop</h1><div className="tabs">{cats.map(x=><button key={x} className={x===c?'on':''} onClick={()=>sc(x)}>{x}</button>)}</div>
 <Grid items={all.filter(x=>c==='All'||x.cat===c)}/><p className="note">Castor oil and coconut oil sold by the gallon too. Message us for bulk prices.</p></section>}
export const About=()=><section className="wrap prose"><h1>Started at a home kitchen in Westmoreland</h1><p>Emelia's Organic Products makes oils, soaps, hair butter and rubs the traditional way: thick, pure and with no salt. Everything is made in Jamaica by Cafellon Fraser and family, then bottled and labelled by hand.</p><p>Our promise is on the seal: Pure. Natural. Healthy.</p><img src="/logo-240.png" alt="Emelia's seal" width="160" height="160" loading="lazy"/></section>;
export const Contact=()=><section className="wrap prose"><h1>Order or ask</h1><p>WhatsApp is fastest.</p><div className="cta"><a className="btn" href={wa("Hi Emelia's!")}>WhatsApp {B.phone}</a><a className="btn ghost" href={`tel:+1${B.phone.replace(/-/g,'')}`}>Call</a></div>
<p>Second line: {B.phone2}<br/>Email: {B.email}<br/>Location: {B.loc}<br/>Delivery and pickup available. Cash and card.</p><div className="soc big"><a href={B.ig}>Instagram</a><a href={B.fb}>Facebook</a><a href={B.tt}>TikTok</a></div></section>;

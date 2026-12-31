import {lazy,Suspense,useEffect,useState} from 'react';import {Routes,Route,NavLink,Link,useLocation} from 'react-router-dom';
import {B,useSite,wa,logoOf,isCustomLogo,contactsOf,socialUrl,SOCIAL_SHORT,setWa,setSiteRef} from './config';import {RateCtx} from './money';import {pick} from './seasons';import {Home,Shop,About,Contact} from './pages/Public';import Assistant from './Assistant';import {Cart,Checkout,Placed} from './pages/Checkout';import {useCart} from './cart';
const Admin=lazy(()=>import('./pages/Admin'));
const Social=({site})=>{const c=contactsOf(site);return <div className="soc">{c.socials.filter(x=>x.url).map((x,k)=><a key={k} href={socialUrl(x.kind,x.url)} aria-label={x.label||x.kind} target="_blank" rel="noreferrer">{SOCIAL_SHORT[x.kind]||'↗'}</a>)}<a href={wa("Hi Emelia's!")} aria-label="WhatsApp" target="_blank" rel="noreferrer">WA</a></div>};
function Seasonal({s,promo}){if(!s)return null;const n=matchMedia('(max-width:700px)').matches?12:22;
 return <><div className="ribbon"><span>{s.bits[0]}</span> {promo||s.msg} <span>{s.bits[1]||s.bits[0]}</span></div>
 <div className="fall" aria-hidden>{Array.from({length:n},(_,i)=><i key={i} style={{left:(i*97%100)+'%',animationDuration:8+(i*7%9)+'s',animationDelay:-(i*3%11)+'s',fontSize:14+(i*5%14)}}>{s.bits[i%s.bits.length]}</i>)}</div></>}
export default function App(){const site=useSite(),{count}=useCart(),loc=useLocation(),[open,setOpen]=useState(false),admin=loc.pathname.startsWith('/admin'),s=pick(site.season),rate=site.showUsd&&+site.usdRate>0?+site.usdRate:0,ct=contactsOf(site);
 setSiteRef(site);if(ct.whatsapp[0]?.number)setWa(ct.whatsapp[0].number);
 useEffect(()=>{setOpen(false);window.scrollTo(0,0)},[loc.pathname]);
 useEffect(()=>{document.documentElement.style.setProperty('--season',s&&!admin?s.accent:'#d4a017')},[s,admin]);
 if(admin)return <Suspense fallback={<p className="pad">Loading admin…</p>}><Routes><Route path="/admin/*" element={<Admin site={site}/>}/></Routes><Assistant mode="admin"/></Suspense>;
 return <RateCtx.Provider value={rate}><Seasonal s={s} promo={site.promo}/>
 <header className="nav"><Link to="/" className="brand"><img src={logoOf(site,s,120)} alt="" width="44" height="44"/><b>Emelia's</b></Link>
 <Link to="/cart" className="cartlk" aria-label={`Cart, ${count} items`}>🛒{count>0&&<i>{count}</i>}</Link>
 <button className="burger" onClick={()=>setOpen(!open)} aria-label="Menu" aria-expanded={open}><i/><i/></button>
 <nav className={open?'open':''}>{[['/','Home'],['/shop','Shop'],['/about','Our story'],['/contact','Contact']].map(([p,l])=><NavLink key={p} to={p} end>{l}</NavLink>)}<Social/></nav></header>
 <main><Routes><Route path="/" element={<Home site={site}/>}/><Route path="/shop" element={<Shop/>}/><Route path="/about" element={<About/>}/><Route path="/contact" element={<Contact site={site}/>}/><Route path="/cart" element={<Cart/>}/><Route path="/checkout" element={<Checkout/>}/><Route path="/order-placed" element={<Placed/>}/><Route path="*" element={<Home site={site}/>}/></Routes></main>
 <footer><img className={isCustomLogo(site,s)?'cl':''} src={logoOf(site,s,128)} alt="" width="64" height="64" loading="lazy"/><p>Pure. Natural. Healthy.<br/>Made in Jamaica 🇯🇲 {ct.addresses[0]?.text||B.loc}</p><Social site={site}/><small>© {new Date().getFullYear()} {B.name} · <Link to="/admin">Staff</Link></small></footer>
 <Assistant mode="public"/></RateCtx.Provider>}

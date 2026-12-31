import {useEffect,useMemo,useState} from 'react';import {collection,doc,onSnapshot,query} from 'firebase/firestore';import {db} from './firebase';
export const OWNERS=['xtaticbizadmin@gmail.com','emeliafraser2020@gmail.com'];
export const B={name:"Emelia's Organic Products",phone:'876-394-0066',phone2:'876-370-7017',wa:'18763940066',email:'emeliafraser2020@gmail.com',
 ig:'https://instagram.com/emeliasorganicproducts2020',fb:'https://facebook.com/search/top?q=Emelia%20Organic',tt:'https://tiktok.com/@emelias_20',loc:'Westmoreland, Jamaica'};
export const normPhone=n=>{const d=String(n||'').replace(/\D/g,'');return d.length===10?'1'+d:d};
export const waTo=(n,t)=>`https://wa.me/${normPhone(n)}?text=${encodeURIComponent(t)}`;
let WA=B.wa,WAD=B.phone,SITE=null;
export const setWa=n=>{const d=normPhone(n);if(d){WA=d;WAD=String(n)}};export const waDisplay=()=>WAD;
export const wa=(t)=>waTo(WA,t);
export const SOCIAL_KINDS=[['instagram','Instagram'],['facebook','Facebook'],['tiktok','TikTok'],['x','X (Twitter)']];
export const SOCIAL_SHORT={instagram:'IG',facebook:'FB',tiktok:'TT',x:'X'};
export const socialUrl=(k,v)=>{v=String(v||'').trim();if(!v)return '#';if(/^https?:\/\//i.test(v))return v;if(/^[\w-]+(\.[\w-]+)+\//.test(v)||/^www\./i.test(v))return 'https://'+v;const h=v.replace(/^@/,'');return({instagram:'https://instagram.com/',facebook:'https://facebook.com/',tiktok:'https://tiktok.com/@',x:'https://x.com/'}[k]||'https://')+h};
export const contactsOf=site=>{const c=site?.contacts;if(c&&typeof c==='object')return{whatsapp:c.whatsapp||[],phones:c.phones||[],emails:Array.isArray(c.emails)?c.emails:[{label:'',email:B.email}],addresses:c.addresses||[],socials:c.socials||[]};
 return{whatsapp:[{label:'',number:B.phone}],emails:[{label:'',email:B.email}],phones:[{label:'Main line',number:B.phone},{label:'Second line',number:B.phone2}],addresses:[{label:'Location',text:B.loc}],socials:[{kind:'instagram',url:B.ig,label:''},{kind:'facebook',url:B.fb,label:''},{kind:'tiktok',url:B.tt,label:''}]}};
export const setSiteRef=s=>{SITE=s};export const curContacts=()=>contactsOf(SITE);
const CLOUD='fbcrx643',PRESET='emeliasorganics';
export const cl=(u,w=600)=>u&&u.includes('/upload/')?u.replace('/upload/',`/upload/f_auto,q_auto,w_${w},c_limit/`):u;
export const clp=(u,w=500)=>u&&u.includes('/upload/')?u.replace('/upload/',`/upload/f_auto,q_auto,w_${w},ar_3:4,c_fill,g_auto/`):u;
export const parseList=t=>{const s=String(t||'').replace(/\r/g,'');let parts=s.split('\n');if(parts.filter(x=>x.trim()).length<=1)parts=s.split(/[;•·●▪◦|]|,(?=\s)/);const seen=new Set();
 return parts.map(x=>x.replace(/^\s*(?:[-–—*•·●▪◦✓✔☑►▶→>]+|\p{Extended_Pictographic}\uFE0F?|\(?\d{1,2}[.)]|[a-z][.)])\s*/iu,'').trim()).filter(x=>{const k=x.toLowerCase();if(!x||seen.has(k))return false;seen.add(k);return true}).slice(0,30)};
export const imgLink=u=>u&&/^https?:\/\//.test(u)?(u.includes('/upload/')?u.replace('/upload/','/upload/f_jpg,q_auto,w_800,c_limit/'):u):'';
export const variantsOf=p=>Array.isArray(p.variants)&&p.variants.length?p.variants:[{size:p.size||'',price:+p.price||0}];
export const vId=(p,v,n)=>n>1?`${p.id}|${v.size}`:p.id;
export const BANK_PRESETS=[['JN Bank','jn'],['Scotiabank','scotiabank'],['NCB','ncb'],['JMMB Bank','jmmb'],['JMMB Bank (stacked logo)','jmmb-stacked','JMMB Bank'],['First Global Bank','first-global'],['CIBC','cibc'],['Sagicor Bank','sagicor'],['BPay by Barita','bpay-barita']].map(([label,f,n])=>({label,logo:`/logos/${f}.png`,fill:{bank:n||label}}));
export const SHIP_PRESETS=[['Knutsford Express','knutsford'],['Zip Mail','zipmail']].map(([label,f])=>({label,logo:`/logos/${f}.png`,fill:{name:label}}));
export async function upload(file){const f=new FormData();f.append('file',file);f.append('upload_preset',PRESET);
 const r=await fetch(`https://api.cloudinary.com/v1_1/${CLOUD}/image/upload`,{method:'POST',body:f});const d=await r.json();if(!d.secure_url)throw new Error('Upload failed');return d.secure_url;}
export const logoOf=(site,s,w=120)=>{const u=(s&&site?.seasonLogos?.[s.id])||site?.logo;if(u)return u.includes('/upload/')?u.replace('/upload/',`/upload/f_auto,q_auto,w_${w*2},c_limit/`):u;return w>130?'/logo-240.png':'/logo-120.png'};
export const isCustomLogo=(site,s)=>!!((s&&site?.seasonLogos?.[s.id])||site?.logo);
export const jmd=n=>'J$'+Number(n||0).toLocaleString();
const rd=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}},wr=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
export function useCol(name){const ca=name==='products'?'eo_c_products':null,[l,s]=useState(()=>ca?rd(ca):null);useEffect(()=>onSnapshot(query(collection(db,name)),q=>{const v=q.docs.map(d=>({id:d.id,...d.data()}));if(ca)wr(ca,v);s(v)},()=>s(x=>x||[])),[name]);return l;}
export function useSite(){const[st,set]=useState(()=>{const c=rd('eo_site');return{d:c||{},r:!!c}});useEffect(()=>{const t=setTimeout(()=>set(x=>x.r?x:{...x,r:true}),4000),u=onSnapshot(doc(db,'settings','site'),d=>{const v=d.data()||{};wr('eo_site',v);set({d:v,r:true})},()=>set(x=>({...x,r:true})));return()=>{clearTimeout(t);u()}},[]);return useMemo(()=>({...st.d,_ready:st.r}),[st]);}
export const FX=[['USD','US$','US dollar'],['CAD','CA$','Canadian dollar'],['GBP','£','British pound'],['EUR','€','Euro']];
export const fxOf=site=>{const out=[];FX.forEach(([code,sym])=>{const e=site?.fx?.[code];let on,rate;if(e){on=e.on;rate=+e.rate}else if(code==='USD'){on=!!site?.showUsd;rate=+site?.usdRate}if(on&&rate>0)out.push({code,sym,rate})});return out};
export const DEFAULTS=[
{id:'d1',name:'Ayurvedic Hair Tonic',size:'2oz (60ml)',price:1600,cat:'Hair',desc:'Promotes growth, prevents loss, nourishes the scalp.',tone:'#1f7a3a'},
{id:'d2',name:'Ayurvedic Hair Tonic',size:'4oz (120ml)',price:3200,cat:'Hair',desc:'The bigger bottle for the full growth journey.',tone:'#1f7a3a'},
{id:'d3',name:'Fusion Hair Growth Oil + Herbal Butter',size:'Combo',price:3600,cat:'Hair',desc:'Stimulates growth, reduces breakage, adds shine.',tone:'#7a4a1f'},
{id:'d4',name:'Black Castor Oil',size:'1 Litre',price:13000,cat:'Hair',desc:'Traditional, thick, pure. No salt. Also sold by the gallon.',tone:'#4a2410'},
{id:'d5',name:'Fusion Pain Relief Rub',size:'2oz (60ml)',price:1500,cat:'Relief',desc:'Soothes muscles and joints with ginger and herbs.',tone:'#b02a1a'},
{id:'d6',name:'Kojic Acid Soap',size:'Bar',price:0,cat:'Skin',desc:'Handcrafted with turmeric and coconut oil. Ask for price.',tone:'#c9871a'}];

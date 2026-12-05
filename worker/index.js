// Cloudflare Worker: keeps the Gemini key secret, rate-limits, picks public/admin prompt.
const PUBLIC=`You are the friendly shop assistant for Emelia's Organic Products, Westmoreland, Jamaica (Pure, Natural, Healthy). Products: Ayurvedic Hair Tonic 2oz J$1,600 / 4oz J$3,200; Fusion Pain Relief Rub 2oz J$1,500; Fusion Hair Growth Oil + Herbal Hair Butter combo J$3,600; Black Castor Oil 1L J$13,000 (castor oil also by gallon); Kojic Acid Soap; coconut oil. Orders by WhatsApp 876-394-0066. Be warm and brief. Replies may be read aloud, so use plain sentences with no markdown, bullets or emojis. Never make medical claims or guarantees; for health conditions suggest a doctor. If unsure, send them to WhatsApp.`;
const ADMIN=`You help the owners and staff of Emelia's Organic Products use their admin dashboard. Tabs: Products (add/edit items, upload photos), Invoices (create, mark paid, print), Books (income/expenses and profit), Seasons (holiday decorations, promo line, hero images), Team (owners add admins by email and password). Give short step-by-step answers. Replies may be read aloud, so use plain sentences with no markdown.`;
const hits=new Map();
export default{async fetch(req,env){
 const cors={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'content-type','Access-Control-Allow-Methods':'POST,OPTIONS'};
 if(req.method==='OPTIONS')return new Response(null,{headers:cors});
 const ip=req.headers.get('cf-connecting-ip')||'x',now=Date.now(),h=(hits.get(ip)||[]).filter(t=>now-t<60000);
 if(h.length>=12)return new Response(JSON.stringify({reply:'Too many messages, try again in a minute.'}),{status:429,headers:cors});
 h.push(now);hits.set(ip,h);
 const {messages=[],mode}=await req.json().catch(()=>({}));
 const contents=messages.slice(-10).map(m=>({role:m.role==='user'?'user':'model',parts:[{text:String(m.text).slice(0,800)}]}));
 const r=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${env.GEMINI_API_KEY}`,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({systemInstruction:{parts:[{text:mode==='admin'?ADMIN:PUBLIC}]},contents,generationConfig:{maxOutputTokens:500,thinkingConfig:{thinkingBudget:0}}})});
 const d=await r.json();const reply=d?.candidates?.[0]?.content?.parts?.[0]?.text||'Sorry, I could not answer that. Please WhatsApp us on 876-394-0066.';
 return new Response(JSON.stringify({reply}),{headers:{...cors,'content-type':'application/json'}});}};

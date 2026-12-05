// Season Engine: each season decorates the whole site. Dates are automatic; admin can force one, switch off, or set a promo line.
const day=864e5;
const easter=y=>{const a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),t=h+l-7*m+114;return new Date(y,Math.floor(t/31)-1,t%31+1)};
const nthSun=(y,mo,n)=>{const d=new Date(y,mo,1);d.setDate(1+((7-d.getDay())%7)+(n-1)*7);return d};
export const SEASONS=[
{id:'christmas',name:'Christmas',bits:['🎄','❄️','⭐','🎁'],accent:'#c8102e',msg:'Gift them something natural. Christmas bundles on WhatsApp.',on:d=>d.getMonth()==11&&d.getDate()<=26},
{id:'newyear',name:'New Year',bits:['✨','🥂','🎆'],accent:'#d4a017',msg:'New year, new roots. Start it with healthy hair.',on:d=>(d.getMonth()==11&&d.getDate()>26)||(d.getMonth()==0&&d.getDate()<=5)},
{id:'valentine',name:"Valentine's",bits:['💚','🌹','💛'],accent:'#d6336c',msg:"Treat someone to self-care this Valentine's.",on:d=>d.getMonth()==1&&d.getDate()>=6&&d.getDate()<=14},
{id:'easter',name:'Easter',bits:['🐣','🌷','🥚','🌿'],accent:'#7b61c9',msg:'Happy Easter from Westmoreland. Fresh-start hair and skin care.',on:d=>{const e=easter(d.getFullYear());return d>=new Date(e-10*day)&&d<=new Date(+e+day)}},
{id:'mothers',name:"Mother's Day",bits:['🌸','💐','🌺'],accent:'#e0568a',msg:'Mom deserves pure and natural. Order her a gift.',on:d=>{const m=nthSun(d.getFullYear(),4,2);return d>=new Date(m-9*day)&&d<=new Date(+m+day)}},
{id:'independence',name:'Independence',bits:['🇯🇲','💚','💛','🖤'],accent:'#f2c200',msg:'Jamaica Land We Love. Proudly made in Jamaica.',on:d=>d.getMonth()==7&&d.getDate()<=6},
{id:'heritage',name:'Heritage Week',bits:['🌿','🥭','🍠','🌴'],accent:'#e07b00',msg:'Heritage Week: wear your roots, grow your roots.',on:d=>d.getMonth()==9&&d.getDate()>=10&&d.getDate()<=20}];
export const pick=(mode,now=new Date())=>mode==='off'?null:(mode&&mode!=='auto'?SEASONS.find(s=>s.id===mode):SEASONS.find(s=>s.on(now)))||null;

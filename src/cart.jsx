import {createContext,useContext,useEffect,useState} from 'react';
const Ctx=createContext(null),KEY='eo_cart';
const load=()=>{try{const v=JSON.parse(localStorage.getItem(KEY));return Array.isArray(v)?v:[]}catch{return[]}};
export function CartProvider({children}){const[items,set]=useState(load);
 useEffect(()=>{try{localStorage.setItem(KEY,JSON.stringify(items))}catch{}},[items]);
 const add=p=>set(c=>c.some(x=>x.id===p.id)?c.map(x=>x.id===p.id?{...x,qty:Math.min(x.qty+1,99)}:x):[...c,{id:p.id,name:p.name,size:p.size||'',price:+p.price||0,image:p.image||'',tone:p.tone||'',inc:Array.isArray(p.items)?p.items.map(i=>`${i.qty>1?i.qty+' × ':''}${i.name}${i.size?' ('+i.size+')':''}`):[],qty:1}]);
 const setQty=(id,q)=>set(c=>q<1?c.filter(x=>x.id!==id):c.map(x=>x.id===id?{...x,qty:Math.min(q,99)}:x));
 const clear=()=>set([]);
 const count=items.reduce((a,x)=>a+x.qty,0),subtotal=items.reduce((a,x)=>a+x.qty*x.price,0);
 return <Ctx.Provider value={{items,add,setQty,clear,count,subtotal}}>{children}</Ctx.Provider>}
export const useCart=()=>useContext(Ctx);

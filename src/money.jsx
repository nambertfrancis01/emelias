import {createContext,useContext} from 'react';import {jmd} from './config';
export const RateCtx=createContext(0);export const useRate=()=>useContext(RateCtx);
export const usdStr=(n,r)=>r>0&&n>0?'US$'+(n/r).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2}):'';
export function Price({n,usd=true}){const r=useRate(),u=usd?usdStr(+n,r):'';return <>{jmd(n)}{u&&<small className="usd">{u}</small>}</>}

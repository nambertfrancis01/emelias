import {createContext,useContext} from 'react';import {jmd} from './config';
export const RateCtx=createContext([]);export const useRates=()=>useContext(RateCtx);
export const fxStr=(n,rates)=>{n=+n;if(!(n>0)||!rates?.length)return '';return rates.map(r=>r.sym+(n/r.rate).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})).join(' · ')};
export function Price({n,usd=true}){const rates=useRates(),u=usd?fxStr(n,rates):'';return <>{jmd(n)}{u&&<small className="usd">{u}</small>}</>}

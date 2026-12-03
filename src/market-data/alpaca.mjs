const round=(v,d=4)=>Number(v.toFixed(d));
export function normalizeAlpacaBars(raw){
 if(!Array.isArray(raw))throw new TypeError("La respuesta de barras no es una lista");
 return raw.map((b,i)=>{const timestamp=String(b?.t??""),date=timestamp.slice(0,10);
  if(!/^\d{4}-\d{2}-\d{2}$/.test(date)||Number.isNaN(Date.parse(timestamp)))throw new Error("Timestamp inválido en la barra "+i);
  const x={date,timestamp,open:Number(b.o),high:Number(b.h),low:Number(b.l),close:Number(b.c),volume:Number(b.v)};
  for(const k of ["open","high","low","close","volume"])if(!Number.isFinite(x[k]))throw new Error("Valor numérico inválido ("+k+") en "+date);
  return x;
 });
}
export function validateBars(bars,o={}){
 const min=o.minBars??60,maxAge=o.maxAgeDays??7,now=o.now??new Date(),issues=[];
 if(!Array.isArray(bars)||bars.length<min)return{valid:false,issues:["Histórico insuficiente: se requieren al menos "+min+" barras"]};
 const seen=new Set();let prev="";
 for(const b of bars){
  if(seen.has(b.date))issues.push("Fecha duplicada: "+b.date);seen.add(b.date);
  if(prev&&b.date<=prev)issues.push("Las barras no están en orden cronológico ascendente");prev=b.date;
  if(!(b.open>0&&b.high>0&&b.low>0&&b.close>0))issues.push("Precio no positivo en "+b.date);
  if(b.low>Math.min(b.open,b.close)||b.high<Math.max(b.open,b.close)||b.low>b.high)issues.push("Relación OHLC incoherente en "+b.date);
  if(b.volume<0)issues.push("Volumen negativo en "+b.date);
  if(Date.parse(b.date+"T00:00:00Z")>now.getTime()+86400000)issues.push("Fecha futura: "+b.date);
 }
 const last=bars.at(-1)?.date;
 if(last){const age=Math.floor((Date.parse(now.toISOString().slice(0,10)+"T00:00:00Z")-Date.parse(last+"T00:00:00Z"))/86400000);if(age>maxAge)issues.push("Última barra obsoleta: "+age+" días");}
 return{valid:issues.length===0,issues};
}
export function calculateIndicators(bars){
 if(!Array.isArray(bars)||bars.length<51)throw new Error("Se necesitan al menos 51 barras para los indicadores");
 const c=bars.map(b=>b.close),mean=a=>a.reduce((s,v)=>s+v,0)/a.length,sma20=mean(c.slice(-20)),sma50=mean(c.slice(-50));
 const changes=[];for(let i=c.length-14;i<c.length;i++)changes.push(c[i]-c[i-1]);
 const gain=mean(changes.map(v=>Math.max(v,0))),loss=mean(changes.map(v=>Math.max(-v,0)));
 const rsi=loss===0?(gain===0?50:100):100-100/(1+gain/loss),ranges=[];
 for(let i=bars.length-14;i<bars.length;i++){const b=bars[i],p=bars[i-1].close;ranges.push(Math.max(b.high-b.low,Math.abs(b.high-p),Math.abs(b.low-p)));}
 const atr=mean(ranges),returns=[];for(let i=c.length-20;i<c.length;i++)returns.push(c[i]/c[i-1]-1);
 const avg=mean(returns),variance=mean(returns.map(v=>(v-avg)**2));
 return{sma20:round(sma20,2),sma50:round(sma50,2),rsi14:round(rsi,2),atr14:round(atr,2),volatility20AnnualizedPct:round(Math.sqrt(variance)*Math.sqrt(252)*100,2),change1dPct:round((c.at(-1)/c.at(-2)-1)*100,2)};
}

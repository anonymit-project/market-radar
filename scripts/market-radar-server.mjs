import http from"node:http";import{readFile}from"node:fs/promises";import path from"node:path";import{fileURLToPath}from"node:url";
import{normalizeAlpacaBars,validateBars,calculateIndicators}from"../src/market-data/alpaca.mjs";
const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"../prototype"),PORT=Number(process.env.PORT||8787),HOST="127.0.0.1",CACHE=900000;let cached=null;
async function loadEnv(){try{const s=await readFile(path.resolve(ROOT,"../.env.local"),"utf8");for(const raw of s.split(/\r?\n/)){const l=raw.trim();if(!l||l.startsWith("#"))continue;const i=l.indexOf("=");if(i<1)continue;const k=l.slice(0,i).trim();let v=l.slice(i+1).trim();if((v.startsWith('"')&&v.endsWith('"'))||(v.startsWith("'")&&v.endsWith("'")))v=v.slice(1,-1);if(/^[A-Z][A-Z0-9_]*$/.test(k)&&!process.env[k])process.env[k]=v;}}catch(e){if(e.code!=="ENOENT")throw e;}}
function json(res,status,obj){res.writeHead(status,{"content-type":"application/json; charset=utf-8","cache-control":"no-store"});res.end(JSON.stringify(obj));}
function marketDate(){const p=new Intl.DateTimeFormat("en-CA",{timeZone:"America/New_York",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date()),o=Object.fromEntries(p.map(x=>[x.type,x.value]));return o.year+"-"+o.month+"-"+o.day;}
async function nvda(){
 if(cached&&Date.now()-cached.at<CACHE)return cached.value;
 const key=process.env.ALPACA_API_KEY,secret=process.env.ALPACA_API_SECRET;if(!key||!secret){const e=new Error("Faltan ALPACA_API_KEY y ALPACA_API_SECRET en .env.local. No introduzcas las claves en el navegador.");e.status=503;throw e;}
 const end=marketDate(),start=new Date(Date.now()-260*86400000).toISOString().slice(0,10),url=new URL("https://data.alpaca.markets/v2/stocks/NVDA/bars");
 url.search=new URLSearchParams({timeframe:"1Day",start,end,limit:"1000",adjustment:"split",feed:"iex",sort:"asc"}).toString();
 const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),20000);let response;
 try{response=await fetch(url,{headers:{"APCA-API-KEY-ID":key,"APCA-API-SECRET-KEY":secret,accept:"application/json"},signal:ctrl.signal});}
 catch(e){const x=new Error(e.name==="AbortError"?"Alpaca no respondió dentro del tiempo límite.":"No se pudo conectar con Alpaca.");x.status=502;throw x;}finally{clearTimeout(timer);}
 if(!response.ok){const m={401:"Alpaca rechazó las claves. Comprueba que sean las claves Paper.",403:"La cuenta no tiene acceso al feed IEX.",429:"Límite temporal alcanzado. Espera antes de volver a consultar."};const e=new Error(m[response.status]||"Alpaca devolvió HTTP "+response.status);e.status=502;throw e;}
 const payload=await response.json();if(payload?.next_page_token){const e=new Error("La respuesta requiere paginación; se detiene para evitar consultas adicionales.");e.status=502;throw e;}
 const bars=normalizeAlpacaBars(payload?.bars),quality=validateBars(bars,{minBars:60,maxAgeDays:7});if(!quality.valid){const e=new Error("Datos rechazados por calidad: "+quality.issues.join("; "));e.status=422;throw e;}
 const last=bars.at(-1),age=Math.max(0,Math.floor((Date.parse(end+"T00:00:00Z")-Date.parse(last.date+"T00:00:00Z"))/86400000));
 const value={symbol:"NVDA",provider:"Alpaca",feed:"IEX",market:"NASDAQ",currency:"USD",adjustment:"split",observedAt:last.date,fetchedAt:new Date().toISOString(),freshnessDays:age,freshnessLabel:age===0?"Último cierre disponible":"Cierre de hace "+age+" días naturales",quality:{status:"valid",issues:[],bars:bars.length},indicators:calculateIndicators(bars),bars};
 cached={at:Date.now(),value};return value;
}
const mime={".html":"text/html; charset=utf-8",".css":"text/css; charset=utf-8",".js":"text/javascript; charset=utf-8",".svg":"image/svg+xml"};
const server=http.createServer(async(req,res)=>{const pathname=new URL(req.url,"http://"+HOST).pathname;if(req.method!=="GET")return json(res,405,{error:"Método no permitido"});if(pathname==="/api/nvda"){try{return json(res,200,await nvda());}catch(e){return json(res,e.status||500,{error:e.message});}}
 const requested=pathname==="/ "||pathname==="/"? "index.html":decodeURIComponent(pathname).replace(/^\/+/, ""),file=path.resolve(ROOT,requested);
 if(!file.startsWith(ROOT+path.sep)&&file!==path.join(ROOT,"index.html"))return json(res,403,{error:"Ruta no permitida"});
 try{const body=await readFile(file);res.writeHead(200,{"content-type":mime[path.extname(file)]||"application/octet-stream","cache-control":"no-store"});res.end(body);}catch{return json(res,404,{error:"Recurso no encontrado"});}
});
await loadEnv();server.listen(PORT,HOST,()=>{process.stdout.write("Market Radar local: http://"+HOST+":"+PORT+"\nFeed: Alpaca IEX · consulta al abrir NVDA · caché en memoria de 15 minutos.\n");});

const round=(value,decimals=2)=>Number(value.toFixed(decimals));

/**
 * Deterministic technical screening rule v0.1.
 * This is a transparent research heuristic, not a validated trading strategy.
 * Score is a rule-completeness score, not a probability of profit.
 */
export function evaluateTechnicalSignal({bars,indicators,quality,provider="Alpaca",feed="IEX",observedAt}){
  if(!Array.isArray(bars)||bars.length<60||!indicators||quality?.status!=="valid"){
    return {status:"abstain",label:"Sin señal",score:null,reasons:["Datos insuficientes o no validados"],levels:null,version:"technical-v0.1"};
  }
  const last=bars.at(-1),price=last.close,{sma20,sma50,rsi14,atr14}=indicators;
  if(![price,sma20,sma50,rsi14,atr14].every(Number.isFinite)||price<=0||atr14<=0){
    return {status:"abstain",label:"Sin señal",score:null,reasons:["Indicadores incompletos o inválidos"],levels:null,version:"technical-v0.1"};
  }
  const trendUp=price>sma20&&sma20>sma50;
  const trendDown=price<sma50&&sma20<sma50;
  const momentumGood=rsi14>=50&&rsi14<=68;
  const momentumWeak=rsi14<45;
  const extended=price>sma20+atr14;
  let score=0;
  if(trendUp)score+=40;
  if(momentumGood)score+=25;
  if(!extended)score+=20;
  if(rsi14<70)score+=15;
  const reasons=[];
  if(trendUp)reasons.push("Tendencia positiva: precio > SMA20 > SMA50");
  else reasons.push("Tendencia no confirmada por las medias móviles");
  if(momentumGood)reasons.push("Momentum constructivo (RSI 50–68)");
  else if(rsi14>68)reasons.push("Momentum elevado: riesgo de comprar sobreextensión");
  else reasons.push("Momentum insuficiente (RSI inferior a 50)");
  if(extended)reasons.push("Precio extendido más de 1 ATR sobre SMA20");
  const entryLow=round(Math.max(sma20-0.75*atr14, sma50-0.25*atr14));
  const entryHigh=round(sma20+0.25*atr14);
  const maxEntry=entryHigh;
  const invalidation=round(entryLow-1.5*atr14);
  const target=round(entryHigh+2*(entryHigh-invalidation));
  let status="wait",label="Esperar";
  if(trendDown&&momentumWeak){status="avoid";label="Evitar";}
  else if(trendUp&&momentumGood&&!extended&&price>=entryLow&&price<=maxEntry){status="buy";label="Compra potencial";}
  else if(price>maxEntry)reasons.push("Precio por encima del máximo de entrada calculado; no perseguir");
  if(status==="buy")reasons.push("Configuración técnica completa; pendiente de validación histórica");
  if(status==="avoid")reasons.push("Tendencia y momentum débiles; no se propone una posición corta");
  return {
    status,label,score,scoreMeaning:"Cumplimiento de reglas; no es probabilidad de éxito",
    reasons,levels:status==="buy"?{entryLow,entryHigh,maxEntry,target,invalidation,riskReward:2}:null,
    observedPrice:round(price),observedAt,provider,feed,horizon:"1–10 sesiones",
    version:"technical-v0.1",strategy:"Tendencia + momentum + control de extensión"
  };
}

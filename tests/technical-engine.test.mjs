import test from "node:test";
import assert from "node:assert/strict";
import { evaluateTechnicalSignal } from "../src/signals/technical-engine.mjs";

const bars=Array.from({length:80},(_,i)=>({date:"2026-01-"+String((i%28)+1).padStart(2,"0"),close:100+i,high:102+i,low:99+i}));
const indicators={sma20:150,sma50:140,rsi14:58,atr14:4};
const quality={status:"valid"};

test("emite compra potencial sólo con tendencia, momentum y precio en rango",()=>{
 const result=evaluateTechnicalSignal({bars,indicators,quality});
 assert.equal(result.status,"buy");
 assert.ok(result.levels.entryLow<result.levels.entryHigh);
 assert.equal(result.levels.maxEntry,result.levels.entryHigh);
 assert.equal(result.levels.riskReward,2);
});
test("espera si el precio supera el máximo aceptable",()=>{
 const result=evaluateTechnicalSignal({bars,indicators:{...indicators,sma20:150,sma50:140,atr14:4,rsi14:58},quality});
 assert.equal(result.status,"buy");
 const extended=evaluateTechnicalSignal({bars:[...bars.slice(0,-1),{...bars.at(-1),close:180}],indicators:{...indicators,sma20:150},quality});
 assert.equal(extended.status,"wait");
 assert.ok(extended.reasons.some(reason=>reason.includes("no perseguir")));
});
test("evita si tendencia y momentum son débiles",()=>{
 const result=evaluateTechnicalSignal({bars,indicators:{sma20:110,sma50:120,rsi14:39,atr14:4},quality});
 assert.equal(result.status,"avoid");
 assert.equal(result.levels,null);
});
test("se abstiene cuando los datos no están validados",()=>{
 const result=evaluateTechnicalSignal({bars,indicators,quality:{status:"invalid"}});
 assert.equal(result.status,"abstain");
 assert.equal(result.score,null);
});
test("el score no se presenta como probabilidad",()=>{
 const result=evaluateTechnicalSignal({bars,indicators,quality});
 assert.match(result.scoreMeaning,/no es probabilidad/);
});

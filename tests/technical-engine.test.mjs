import test from "node:test";
import assert from "node:assert/strict";
import { evaluateTechnicalSignal } from "../src/signals/technical-engine.mjs";

const bars=Array.from({length:80},(_,i)=>({date:new Date(Date.UTC(2026,0,1+i)).toISOString().slice(0,10),close:100+i,high:102+i,low:99+i}));
const setupBars=[...bars.slice(0,-1),{...bars.at(-1),close:150,high:152,low:149}];
const indicators={sma20:150,sma50:140,rsi14:58,atr14:4};
const quality={status:"valid"};

test("emite compra potencial sólo con tendencia, momentum y precio en rango",()=>{
 const result=evaluateTechnicalSignal({bars:setupBars,indicators,quality});
 assert.equal(result.status,"buy");
 assert.ok(result.levels.entryLow<result.levels.entryHigh);
 assert.equal(result.levels.maxEntry,result.levels.entryHigh);
 assert.equal(result.levels.riskReward,2);
});
test("espera si el precio supera el máximo aceptable",()=>{
 const result=evaluateTechnicalSignal({bars:setupBars,indicators,quality});
 assert.equal(result.status,"buy");
 const extended=evaluateTechnicalSignal({bars:[...setupBars.slice(0,-1),{...setupBars.at(-1),close:180,high:182,low:179}],indicators,quality});
 assert.equal(extended.status,"wait");
 assert.ok(extended.reasons.some(reason=>reason.includes("no perseguir")));
});
test("evita si tendencia y momentum son débiles",()=>{
 const result=evaluateTechnicalSignal({bars:[...setupBars.slice(0,-1),{...setupBars.at(-1),close:100,high:102,low:99}],indicators:{sma20:110,sma50:120,rsi14:39,atr14:4},quality});
 assert.equal(result.status,"avoid");
 assert.equal(result.levels,null);
});
test("se abstiene cuando los datos no están validados",()=>{
 const result=evaluateTechnicalSignal({bars:setupBars,indicators,quality:{status:"invalid"}});
 assert.equal(result.status,"abstain");
 assert.equal(result.score,null);
});
test("el score no se presenta como probabilidad",()=>{
 const result=evaluateTechnicalSignal({bars,indicators,quality});
 assert.match(result.scoreMeaning,/no es probabilidad/);
});

/* Portfolio demos: PTP uses the verified academic workbook rules; stock and loan are independent educational models. */
(function(root){
'use strict';
const finite=(x,min,max)=>typeof x==='number'&&Number.isFinite(x)&&x>=min&&x<=max;
const integer=(x,min,max)=>finite(x,min,max)&&Number.isInteger(x);
const round=x=>Math.round((x+Number.EPSILON)*100)/100;
function exposure(records){
 const sums=new Map();
 for(const row of records){if(!integer(row.minutes,1,480)||!row.worker||!row.day)throw Error('Parte no válido');const key=row.worker+'|'+row.day;const n=(sums.get(key)||0)+row.minutes;if(n>480)throw Error('El total supera 480 minutos en la jornada ficticia.');sums.set(key,n);}
 return {minutes:[...sums.values()].reduce((a,b)=>a+b,0),days:sums.size,parts:records.length};
}
function ptpPart(base,quinquenios,factors,minutes){
 if(!finite(base,0,100000)||!integer(quinquenios,0,20)||!integer(factors,0,3)||!integer(minutes,1,480))throw Error('Parte no válido');
 const reference=base*(1+quinquenios*.05),rate=[0,.2,.25,.3][factors],multiplier=minutes<=60?0:minutes<=240?.5:1;
 return {reference:round(reference),rate,multiplier,amount:round(reference*rate*multiplier)};
}
function stock(initial,entries,exits,minimum,target){
 if(![initial,entries,exits,minimum,target].every(x=>integer(x,0,100000))||target<minimum||exits>initial+entries)throw Error('Revisa las cantidades: objetivo ≥ mínimo y salidas ≤ stock disponible.');
 const balance=initial+entries-exits;return {balance,low:balance<=minimum,order:balance<=minimum?Math.max(0,target-balance):0};
}
function loan(principal,annual,months){
 if(!finite(principal,100,1000000)||!finite(annual,0,30)||!integer(months,1,360))throw Error('Revisa importe, interés y plazo.');
 const rate=annual/1200;const payment=rate===0?principal/months:principal*rate/(-Math.expm1(-months*Math.log1p(rate)));
 // No fees, fixed nominal interest; theoretical schedule, with amounts rounded only for display.
 const rows=[];let balance=principal;
 for(let n=1;n<=months;n++){const interest=balance*rate;const paid=n===months?balance+interest:payment;const amort=paid-interest;balance=n===months?0:Math.max(0,balance-amort);rows.push({n,paid:round(paid),interest:round(interest),amort:round(amort),balance:round(balance)});}
 return {payment:round(payment),interest:round(payment*months-principal),total:round(payment*months),rows};
}
const api={exposure,ptpPart,stock,loan};if(typeof module!=='undefined'&&module.exports)module.exports=api;
if(typeof document==='undefined')return;
const lang=document.documentElement.lang;const locale=({es:'es-ES',eu:'eu-ES',en:'en-GB'})[lang]||'es-ES';const labels={"eu":{"Parte no válido":"Lan-parte baliogabea","El total supera 480 minutos en la jornada ficticia.":"Fikziozko lanaldiko guztizkoak 480 minutu gainditzen ditu.","Revisa las cantidades: objetivo ≥ mínimo y salidas ≤ stock disponible.":"Berrikusi kantitateak: helburua ≥ gutxienekoa eta irteerak ≤ stock erabilgarria.","Revisa importe, interés y plazo.":"Berrikusi zenbatekoa, interesa eta epea.","Trabajador ":"Langilea ","Día ":"Eguna "," uds.":" unit.","Reponer":"Hornitu berriz","Suficiente":"Nahikoa"},"en":{"Parte no válido":"Invalid work record","El total supera 480 minutos en la jornada ficticia.":"The total exceeds 480 minutes in the fictitious working day.","Revisa las cantidades: objetivo ≥ mínimo y salidas ≤ stock disponible.":"Check quantities: target ≥ minimum and outgoing stock ≤ available stock.","Revisa importe, interés y plazo.":"Check the amount, interest rate and term.","Trabajador ":"Worker ","Día ":"Day "," uds.":" units","Reponer":"Replenish","Suficiente":"Sufficient"}};const localize=s=>labels[lang]?.[s]||s;const fmt=n=>n.toLocaleString(locale);const euro=n=>n.toLocaleString(locale,{style:'currency',currency:'EUR'});
const panel=document.querySelector('[data-demo]');if(!panel)return;
const form=panel.querySelector('form'), result=panel.querySelector('.demo-result'), error=panel.querySelector('.demo-error');
const set=(key,value)=>{const el=panel.querySelector('[data-value="'+key+'"]');if(el)el.textContent=value;};
const get=name=>form.elements.namedItem(name).valueAsNumber;
let records=[];
const profiles={A:{base:60,q:2},B:{base:70,q:1},C:{base:80,q:0}};
const sample=()=>[{worker:'A',day:'01',minutes:90,factors:2},{worker:'B',day:'01',minutes:60,factors:1},{worker:'A',day:'02',minutes:270,factors:3}];
const ptpLabels={es:{none:'Sin PTP',half:'Media',full:'Completa',remove:'Quitar parte'},eu:{none:'PTPrik gabe',half:'Erdia',full:'Osoa',remove:'Kendu lan-partea'},en:{none:'No PTP',half:'Half',full:'Full',remove:'Remove record'}}[lang]||{none:'Sin PTP',half:'Media',full:'Completa',remove:'Quitar parte'};
function render(){error.textContent='';try{
 if(panel.dataset.demo==='ptp'){
 const s=exposure(records);set('minutes',fmt(s.minutes)+' min');set('parts',fmt(s.parts));const tbody=panel.querySelector('tbody');tbody.replaceChildren();let total=0;const totals={A:0,B:0,C:0};
 records.forEach((r,index)=>{const profile=profiles[r.worker];const p=ptpPart(profile.base,profile.q,r.factors,r.minutes);total+=p.amount;totals[r.worker]+=p.amount;const tr=document.createElement('tr');[localize('Trabajador ')+r.worker,localize('Día ')+r.day,fmt(r.minutes)+' min',fmt(r.factors),fmt(p.rate*100)+' %',p.multiplier===0?ptpLabels.none:p.multiplier===.5?ptpLabels.half:ptpLabels.full,euro(p.reference),euro(p.amount)].forEach(v=>{const td=document.createElement('td');td.textContent=v;tr.append(td);});const td=document.createElement('td'),button=document.createElement('button');button.type='button';button.textContent=ptpLabels.remove;button.addEventListener('click',()=>{records.splice(index,1);render();form.elements.worker.focus();});td.append(button);tr.append(td);tbody.append(tr);});set('amount',euro(round(total)));for(const worker of Object.keys(totals))set('total-'+worker,euro(round(totals[worker])));
 }else if(panel.dataset.demo==='stock'){
 const s=stock(get('initial'),get('entries'),get('exits'),get('minimum'),get('target'));set('balance',fmt(s.balance)+localize(' uds.'));set('order',fmt(s.order)+localize(' uds.'));set('status',s.low?localize('Reponer'):localize('Suficiente'));panel.dataset.low=String(s.low);
 }else{
 const s=loan(get('principal'),get('annual'),get('months'));set('payment',euro(s.payment));set('interest',euro(s.interest));set('total',euro(s.total));const tbody=panel.querySelector('tbody');tbody.replaceChildren();const rows=s.rows.length<=4?s.rows:[...s.rows.slice(0,3),s.rows[s.rows.length-1]];rows.forEach(r=>{const tr=document.createElement('tr');[fmt(r.n),euro(r.paid),euro(r.interest),euro(r.balance)].forEach(v=>{const td=document.createElement('td');td.textContent=v;tr.append(td);});tbody.append(tr);});
 }
 result.hidden=false;
 }catch(e){error.textContent=localize(e.message);result.hidden=true;}}
form.addEventListener('submit',e=>{e.preventDefault();if(panel.dataset.demo==='ptp'){const row={worker:form.elements.worker.value,day:form.elements.day.value,minutes:get('minutes'),factors:Number(form.elements.factors.value)};try{exposure([...records,row]);const profile=profiles[row.worker];ptpPart(profile.base,profile.q,row.factors,row.minutes);records.push(row);}catch(e){error.textContent=localize(e.message);return;}}render();});
form.addEventListener('reset',()=>{records=sample();setTimeout(render,0);});
if(panel.dataset.demo==='ptp')records=sample();render();
})(typeof globalThis==='undefined'?this:globalThis);

(()=>{'use strict';
const legacy={"plan":"plan.html","day-0":"sobota.html","chinatown":"sobota.html","day-1":"niedziela.html","day-2":"poniedzialek.html","muzea":"muzea.html","trasa-nhm":"nhm.html","trasa-british":"british-museum.html","trasa-science":"science-museum.html","trasa-arsenal":"arsenal.html","arsenal":"arsenal.html","mapy":"mapy.html","transport":"bilety.html","jedzenie":"jedzenie.html","pogoda":"pogoda.html","swiatlo":"pogoda.html","koszty":"budzet.html","fx":"budzet.html","eta":"budzet.html","train":"budzet.html","metro":"budzet.html","arsenalCost":"budzet.html","food":"budzet.html","luggage":"budzet.html","flightCost":"budzet.html","hotelCost":"budzet.html","otherCost":"budzet.html","total":"budzet.html","totalStatus":"budzet.html","gbpTotal":"budzet.html","gbpPln":"budzet.html","plnTotal":"budzet.html","reset":"budzet.html","organizacja":"przygotowania.html","dokumenty":"przygotowania.html","zrodla":"zrodla.html","tab-0":"sobota.html","tab-1":"niedziela.html","tab-2":"poniedzialek.html"};
const filename=location.pathname.split('/').pop()||'index.html';
if(filename==='index.html'||filename==='londyn.html'){
let id='';try{id=decodeURIComponent(location.hash.slice(1));}catch{}
const target=legacy[id];
if(target){location.replace(target+'#'+(id.startsWith('tab-')?'day-'+id.slice(4):id));return;}
if(filename==='londyn.html'){location.replace('index.html');return;}
}
const storeKey='london-trip-2027-feb6-arsenal-v1';
const defaults={fx:'5.36',eta:'40',train:'',metro:'31.50',arsenalCost:'17',food:'0',luggage:'0',flightCost:'422.52',hotelCost:'',otherCost:''};
const fields=Object.keys(defaults).filter(id=>document.getElementById(id));
const checks=[...document.querySelectorAll('[data-check]')];
function read(){try{const data=JSON.parse(localStorage.getItem(storeKey)||'{}');return data&&typeof data==='object'&&!Array.isArray(data)?data:{};}catch{return {};}}
const saved=read();
fields.forEach(id=>{document.getElementById(id).value=saved.fields?.[id]??defaults[id];});
checks.forEach(el=>{el.checked=!!saved.checks?.[el.dataset.check];});
function persist(){const latest=read();const next={...latest,fields:{...latest.fields},checks:{...latest.checks}};
fields.forEach(id=>{next.fields[id]=document.getElementById(id).value;});
checks.forEach(el=>{next.checks[el.dataset.check]=el.checked;});
try{localStorage.setItem(storeKey,JSON.stringify(next));}catch{}
}
const money=(n,c='PLN')=>new Intl.NumberFormat('pl-PL',{style:'currency',currency:c,maximumFractionDigits:2}).format(n);
const val=id=>Math.max(0,Number(document.getElementById(id)?.value)||0);
function update(){if(!document.getElementById('total'))return;
const gbp=['eta','train','metro','arsenalCost','food','luggage'].reduce((sum,id)=>sum+val(id),0);
const pln=['flightCost','hotelCost','otherCost'].reduce((sum,id)=>sum+val(id),0);
document.getElementById('total').textContent=money(gbp*val('fx')+pln);
document.getElementById('gbpTotal').textContent=money(gbp,'GBP');
document.getElementById('gbpPln').textContent=money(gbp*val('fx'));
document.getElementById('plnTotal').textContent=money(pln);
const missing=[['flightCost','lotów'],['hotelCost','noclegu'],['train','pociągu lotniskowego'],['otherCost','pozostałych kosztów']].filter(([id])=>document.getElementById(id)?.value==='').map(([,label])=>label);
document.getElementById('totalStatus').textContent=missing.length?'Suma częściowa – brakuje: '+missing.join(', ')+'.':'Suma według wpisanych kwot, z szacunkowymi wydatkami na miejscu.';
}
fields.forEach(id=>document.getElementById(id).addEventListener('input',()=>{update();persist();}));
checks.forEach(el=>el.addEventListener('change',persist));
document.getElementById('reset')?.addEventListener('click',()=>{fields.forEach(id=>document.getElementById(id).value=defaults[id]);update();persist();});
update();
})();
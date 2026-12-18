import { calculate, RATES, visitOptions } from './lib/snowBudget.mjs';
const $=id=>document.getElementById(id);
const combinedService={name:'Driveway, sidewalk, walkway & steps',price:125,scope:'Combined residential snow clearing: driveway, adjacent sidewalk, walkway, front steps and entrance.'};
const cities=['Vancouver','Burnaby','Richmond','Surrey','Abbotsford','Langley','Delta','Coquitlam','Port Coquitlam','Port Moody','New Westminster','North Vancouver','West Vancouver','White Rock','Maple Ridge','Pitt Meadows','Mission','Chilliwack','Tsawwassen'];
let mapsPromise,draft,revision=0;
function maps(){if(window.google?.maps?.Geocoder)return Promise.resolve();if(!mapsPromise)mapsPromise=new Promise((resolve,reject)=>{window.plowMapsReady=resolve;const s=document.createElement('script');s.src=`https://maps.googleapis.com/maps/api/js?key=${import.meta.env.VITE_GOOGLE_MAPS_BROWSER_KEY}&loading=async&callback=plowMapsReady`;s.onerror=()=>{mapsPromise=null;reject(new Error('Google Maps could not load. Please try again.'));};document.head.append(s);});return mapsPromise;}
$('simple-form').addEventListener('submit',async e=>{e.preventDefault();const rev=++revision;$('error').textContent='';$('result').hidden=true;draft=null;const submit=$('estimate');submit.disabled=true;submit.textContent='Finding your property…';try{await maps();const {results}=await new google.maps.Geocoder().geocode({address:$('address').value.trim(),componentRestrictions:{country:'CA',administrativeArea:'BC'},region:'CA'});if(rev!==revision)return;const place=results[0];const component=type=>place?.address_components.find(c=>c.types.includes(type));if(!place||place.partial_match||!component('street_number')||!component('route')||component('administrative_area_level_1')?.short_name!=='BC')throw new Error('Enter a complete street address and city so Google can find the property.');const locality=component('locality')?.long_name||'';const city=cities.find(c=>c.toLowerCase()===locality.toLowerCase())||cities.find(c=>locality.toLowerCase().includes(c.toLowerCase()));if(!city)throw new Error('This address is outside our current Metro Vancouver and Fraser Valley estimate area. Contact us for help.');const commercial=truckScope();
if(!commercial && $('kind').value!=='house')throw Error('Choose the property type.');
$('found').textContent=place.formatted_address;
$('commercial').hidden=!commercial;
$('manual').hidden=!commercial;
$('choices').hidden=true;
$('request').hidden=true;
$('result-title').textContent=commercial?'Plow truck · estimate per visit':'Your residential starting estimate';
$('estimate').textContent=commercial?'Find my property':'Show my price →';
$('result').hidden=false;
const center=place.geometry.location;
const map=new google.maps.Map($('map'),{center,zoom:commercial?18:19,mapTypeId:'satellite',tilt:0,streetViewControl:false,mapTypeControl:false,fullscreenControl:commercial,disableDoubleClickZoom:commercial});
$('booking').value='seasonal';
function review(service,base,notes,salt){
 const options=visitOptions(base);
 const fmt=n=>'$'+n.toFixed(2);
 $('choices').hidden=false;
 $('locked').textContent=fmt(options.seasonal);
 $('single').textContent=fmt(options.oneOff);
 const select=()=>{
 const single=$('booking').value==='oneOff';
 const estimate=single?options.oneOff:options.seasonal;
 const unit=single?'per one-off visit':'per seasonal-route visit';
 $('price').textContent=fmt(estimate)+' CAD '+unit;
 const extra=salt===undefined?'':' Additional salt-only visit without plow call-out '+fmt(visitOptions(salt)[$('booking').value])+'.';
 $('scope').textContent=notes+extra;

 draft={address:place.formatted_address,postal:component('postal_code')?.long_name||'',city,service,estimate,unit,notes:fmt(estimate)+' '+unit+'. '+notes+extra,createdAt:new Date().toISOString()};
 $('request').hidden=false;
 };
 $('booking').onchange=select;select();
}
if(!commercial){
 const s=combinedService;

 $('note').textContent='Standard residential starting estimate before GST. One-off visits and unusual access require review.';
 review(s.name,s.price,'Standard home. '+s.scope+' Confirm scope, price and availability.');
}else{
 setupLot(map,center,city,review,rev);
 // Owner-supplied clearing allowance for this scope, never a measured area.
 const site=knownLot(place.address_components);
 if(site && $('kind').value==='lot'){
  const base=RATES.commercialCallout+site.clearing;
  review('Commercial lot · '+site.scope,base,
   'Seasonal estimate includes $'+site.clearing+' for '+site.scope+' and the $'+RATES.commercialCallout+' truck call-out. Before GST. Subject to site review.');
  $('note').textContent='This estimate uses the saved site scope. To change it, enter the full clearing area or draw it on the map below.';
 }
}
$('result').focus();
$('result').scrollIntoView({block:'start'});
}catch(err){$('error').textContent=err.message?.includes('ZERO_RESULTS')?'We couldn’t find that address. Check the street number and city.':err.message||'We couldn’t locate that address. Please try again.';}finally{submit.disabled=false;submit.textContent=buttonText();}});
$('request').addEventListener('click',()=>{if(!draft)return;try{sessionStorage.setItem('plowwow.quoteDraft.v1',JSON.stringify(draft));sessionStorage.removeItem('plowwow.quoteReceipt.v1');window.top.location.href='/quote/request';}catch{$('error').textContent='Your browser could not keep the estimate. Call 604-761-1518 or email wow@plowwow.com.';}});

function knownLot(components){
 const part=type=>components.find(c=>c.types.includes(type))?.long_name?.trim().toLowerCase();
 if(part('street_number')==='880' && /^malkin (ave|avenue)\.?$/.test(part('route')) &&
    part('locality')==='vancouver' && !part('subpremise')){
  return {clearing:202,scope:'the lot including five side parking spaces'};
 }
}
function truckScope(){return ['lot','strata','large'].includes($('kind').value)}
function buttonText(){return truckScope()?'Find my property →':'Show my price →'}
for(const id of ['address','kind'])$(id).addEventListener('input',()=>{
 revision++; draft=null; $('result').hidden=true; $('error').textContent='';
 $('estimate').textContent=buttonText();
});

function setupLot(map,center,city,review,rev){
 const shapes=[], outlines=[];
 let points=[],geometry;
 const path=new google.maps.Polyline({map,clickable:false,strokeColor:'#ffbd24',strokeWeight:4});
 $('measure').reset();

 const rates='CAD $'+RATES.commercialCallout+' truck call-out per plow visit + $'+RATES.lotPerSqFt+'/sq ft + $'+RATES.walkPerFoot+'/linear ft of walkway, before GST.';
 function invalidate(){
  $('note').textContent='Enter the total square feet below or outline the pavement on the map. Include side parking once.';
  draft=null; $('choices').hidden=true;$('booking').onchange=null; $('scope').textContent=rates; $('request').hidden=true;$('price').textContent='Enter area to see both prices';
  $('issue').textContent='';$('area-status').textContent=shapes.length+' saved areas · '+points.length+' points in progress';
 }
 function update(){
  path.setPath(points);invalidate();
  $('lot').value=shapes.length?Math.round(geometry.totals(shapes).lot):'';
  $('lot').readOnly=!!(shapes.length||points.length);
 }
 update();
 const moduleURL='/snow-removal-calculator/geometry.mjs';
 import(/* @vite-ignore */ moduleURL).then(g=>{
  if(rev!==revision)return;
  geometry=g;
  map.addListener('click',e=>{
   if(rev!==revision||!e.latLng)return;
   points.push(e.latLng.toJSON());update();
  });
 }).catch(()=>{$('issue').textContent='Map drawing unavailable. Enter the clearing area in square feet.'});
 $('finish').onclick=()=>{
  try{
   if(!geometry)throw Error('Wait for the map or enter square feet.');
   const shape={kind:'parking',points};
   shape.amount=geometry.validateShape(shape,shapes,center.toJSON());
   outlines.push(new google.maps.Polygon({paths:points,map,clickable:false,strokeColor:'#ffbd24',fillColor:'#ffbd24',fillOpacity:.35}));
   shapes.push(shape);points=[];update();
  }catch(error){$('issue').textContent=error.message}
 };
 $('undo').onclick=()=>{
  if(!points.length&&shapes.length){points=shapes.pop().points;outlines.pop().setMap(null)}
  if(points.length){points.pop();update()}
 };
 $('clear').onclick=()=>{outlines.splice(0).forEach(o=>o.setMap(null));shapes.length=0;points=[];update()};
 $('measure').oninput=invalidate;
 $('measure').onsubmit=e=>{
  e.preventDefault();invalidate();
  try{
   if(points.length)throw Error('Finish the outline or clear the map first.');
   const lot=$('lot').valueAsNumber, walk=$('walk').valueAsNumber;
   if(!(lot>0))throw Error('Enter the total clearing area.');
   const t=calculate({commercial:true,city:city==='Tsawwassen'?'Delta':city,lot,walk,snow:1,salt:0,units:'imperial'});
   const money=n=>'$'+visitOptions(n).seasonal.toFixed(2);
   const detail='Seasonal base: '+money(t.callout)+' truck call-out + '+money(t.openArea)+' for '+lot+' sq ft ('+(shapes.length?'map outline':'manual')+') + '+money(t.walkway)+' for '+walk+' linear ft of walkway = '+money(t.combined)+' per plow visit. Before GST. Site review required.';
   const name=$('kind').selectedOptions[0].textContent;
   review(name+' · snow and salt',t.combined,detail+' '+rates+' Map outlines are not attached.',t.saltOnly);
   $('price').scrollIntoView({block:'center'});
  }catch(error){$('issue').textContent=error.message}
 };
}

import { calculate, RATES } from './lib/snowBudget.mjs';
const $=id=>document.getElementById(id);
const combinedService={name:'Driveway, sidewalk, walkway & steps',price:125,scope:'Combined residential snow clearing: driveway, adjacent sidewalk, walkway, front steps and entrance.'};
const cities=['Vancouver','Burnaby','Richmond','Surrey','Abbotsford','Langley','Delta','Coquitlam','Port Coquitlam','Port Moody','New Westminster','North Vancouver','West Vancouver','White Rock','Maple Ridge','Pitt Meadows','Mission','Chilliwack','Tsawwassen'];
let mapsPromise,draft,revision=0;
function maps(){if(window.google?.maps?.Geocoder)return Promise.resolve();if(!mapsPromise)mapsPromise=new Promise((resolve,reject)=>{window.plowMapsReady=resolve;const s=document.createElement('script');s.src=`https://maps.googleapis.com/maps/api/js?key=${import.meta.env.VITE_GOOGLE_MAPS_BROWSER_KEY}&loading=async&callback=plowMapsReady`;s.onerror=()=>{mapsPromise=null;reject(new Error('Google Maps could not load. Please try again.'));};document.head.append(s);});return mapsPromise;}
$('simple-form').addEventListener('submit',async e=>{e.preventDefault();const rev=++revision;$('error').textContent='';$('result').hidden=true;draft=null;const submit=$('estimate');submit.disabled=true;submit.textContent='Finding your property…';try{await maps();const {results}=await new google.maps.Geocoder().geocode({address:$('address').value.trim(),componentRestrictions:{country:'CA',administrativeArea:'BC'},region:'CA'});if(rev!==revision)return;const place=results[0];const component=type=>place?.address_components.find(c=>c.types.includes(type));if(!place||place.partial_match||!component('street_number')||!component('route')||component('administrative_area_level_1')?.short_name!=='BC')throw new Error('Enter a complete street address and city so Google can find the property.');const locality=component('locality')?.long_name||'';const city=cities.find(c=>c.toLowerCase()===locality.toLowerCase())||cities.find(c=>locality.toLowerCase().includes(c.toLowerCase()));if(!city)throw new Error('This address is outside our current Metro Vancouver and Fraser Valley estimate area. Contact us for help.');const commercial=$('kind').value==='lot';
if(!commercial && $('kind').value!=='house')throw Error('Choose the property type.');
$('found').textContent=place.formatted_address;
$('commercial').hidden=!commercial;
$('result-title').textContent=commercial?'Commercial lot · estimate per visit':'Your residential starting estimate';
$('estimate').textContent=commercial?'Find my lot':'Show my price →';
$('result').hidden=false;
const center=place.geometry.location;
const map=new google.maps.Map($('map'),{center,zoom:commercial?18:19,mapTypeId:'satellite',tilt:0,streetViewControl:false,mapTypeControl:false,fullscreenControl:commercial,disableDoubleClickZoom:commercial});
function review(service,estimate,notes){
 draft={address:place.formatted_address,postal:component('postal_code')?.long_name||'',city,service,estimate,unit:'per seasonal-route visit',notes,createdAt:new Date().toISOString()};
 $('request').hidden=false;
}
if(!commercial){
 const s=combinedService;
 $('price').textContent='$'+s.price+' CAD / visit';
 $('scope').textContent=s.scope;
 $('note').textContent='Standard residential starting estimate before GST. One-off visits and unusual access require review.';
 review(s.name,s.price,'Residential seasonal route starting estimate. '+s.scope+' Confirm scope, price and availability.');
}else{
 setupLot(map,center,city,review,rev);
}
$('result').focus();
$('result').scrollIntoView({block:'start'});
}catch(err){$('error').textContent=err.message?.includes('ZERO_RESULTS')?'We couldn’t find that address. Check the street number and city.':err.message||'We couldn’t locate that address. Please try again.';}finally{submit.disabled=false;submit.textContent=buttonText();}});
$('request').addEventListener('click',()=>{if(!draft)return;try{sessionStorage.setItem('plowwow.quoteDraft.v1',JSON.stringify(draft));sessionStorage.removeItem('plowwow.quoteReceipt.v1');window.top.location.href='/quote/request';}catch{$('error').textContent='Your browser could not keep the estimate. Call 604-761-1518 or email wow@plowwow.com.';}});

function buttonText(){return $('kind').value==='lot'?'Find my lot →':'Show my price →'}
for(const id of ['address','kind'])$(id).addEventListener('input',()=>{
 revision++; draft=null; $('result').hidden=true; $('error').textContent='';
 $('estimate').textContent=buttonText();
});

function setupLot(map,center,city,review,rev){
 const shapes=[], outlines=[];
 let points=[],geometry;
 const path=new google.maps.Polyline({map,clickable:false,strokeColor:'#ffbd24',strokeWeight:4});
 $('measure').reset();
 $('note').textContent='Combined snow and salt service. Enter square footage manually or mark one or more separate areas below.';
 const rates='CAD $'+RATES.commercialCallout+' truck call-out per plow visit + $'+RATES.lotPerSqFt+'/sq ft + $'+RATES.walkPerFoot+'/linear ft of walkway, before GST.';
 function invalidate(){
  draft=null; $('scope').textContent=rates; $('request').hidden=true;$('price').textContent='Area required';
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
  points.pop();update();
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
   const money=n=>'$'+n.toFixed(2);
   const detail=money(t.callout)+' truck call-out + '+money(t.openArea)+' for '+lot+' sq ft ('+(shapes.length?'map outline':'manual')+') + '+money(t.walkway)+' for '+walk+' linear ft of walkway = '+money(t.combined)+' per plow visit. Additional salt-only visit '+money(t.saltOnly)+' without truck call-out. Before GST. Site review required.';
   $('price').textContent=money(t.combined)+' CAD / visit';
   $('scope').textContent=detail+' '+rates;
   review('Commercial lot · snow and salt',t.combined,'Commercial seasonal route. '+detail+' Map outlines not attached.');
   $('price').scrollIntoView({block:'center'});
  }catch(error){$('issue').textContent=error.message}
 };
}

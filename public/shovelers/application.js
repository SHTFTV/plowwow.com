import {endpoint,publicKey} from '/contractor/contractor-config.js';
import {validateShovelerApplication} from '/shovelers/shoveler-schema.js';
const form=document.querySelector('form'),status=document.querySelector('#status'),button=form.querySelector('button[type=submit]');
const privateIntakeOrigin='https://uxfzsopnuklopjcrtmxh.supabase.co';
const approvedEndpoint=privateIntakeOrigin+'/functions/v1/plowwow-contractor-apply';
if(endpoint!==approvedEndpoint)throw Error('The approved private application service is not configured.');
const startedAt=Date.now();let pending=null;
form.addEventListener('input',()=>{pending=null;});
async function request(payload){const response=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+publicKey,apikey:publicKey},body:JSON.stringify(payload)});const data=await response.json();if(!response.ok)throw Error(data.error||'We could not save your application. Please try again.');return data;}
form.addEventListener('submit',async event=>{event.preventDefault();if(button.disabled)return;const raw=Object.fromEntries(new FormData(form));const file=raw.resume?.size?raw.resume:null;
let application;try{application=validateShovelerApplication({...raw,consent:raw.consent==='on',resume:file?{type:file.type||(/\.pdf$/i.test(file.name)?'application/pdf':''),size:file.size}:null});if(file&&new TextDecoder().decode(await file.slice(0,5).arrayBuffer())!=='%PDF-')throw Error('Choose a valid PDF document for your resume.');}catch(error){status.textContent=error.message;status.focus();return;}
button.disabled=true;button.textContent='Sending…';status.textContent='Saving your application privately…';
try{if(!pending)pending=await request({action:'start',applicationType:'shoveler',application,hp:raw.company_url,startedAt});
if(pending.resumeUpload){if(!file)throw Error('Select the resume again or restart your application.');const uploadUrl=new URL(pending.resumeUpload.url);
if(uploadUrl.origin!==privateIntakeOrigin||uploadUrl.pathname!=='/storage/v1/object/upload/sign/shoveler-resumes/'+pending.id+'/resume.pdf')throw Error('The private resume upload destination was not recognized.');
const uploaded=await fetch(uploadUrl.href,{method:'PUT',headers:{'Content-Type':'application/pdf','x-upsert':'false'},body:file});if(!uploaded.ok)throw Error('The PDF upload did not complete. Keep this form open and retry.');pending.resumeUpload=null;}
const result=await request({action:'finish',id:pending.id,token:pending.token});if(result.success!==true||!result.id)throw Error('Submission was not confirmed. Please retry.');form.reset();pending=null;status.textContent='Application received. Your reference is '+result.id+'. PlowWow will review your details and contact you if there is a suitable opportunity. This is not a job offer or a guarantee of work.';status.focus();}catch(error){status.textContent=error.message||'We could not confirm your application. Your details are still here; please retry.';status.focus();}finally{button.disabled=false;button.textContent='Send my shoveler application';}
});

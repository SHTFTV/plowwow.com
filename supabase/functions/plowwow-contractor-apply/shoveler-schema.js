export const resumeMaxBytes=5*1024*1024;
export function validateShovelerApplication(raw){
 const data={};
 const limits={name:100,email:255,phone:30,city:100,postalCode:7,areas:250,transport:60,response:40,availability:600,experience:1200,tools:330};
 for(const [key,max] of Object.entries(limits)){data[key]=String(raw[key]??'').trim();if(data[key].length>max)throw Error('Please shorten the '+key+' field.');}
 for(const key of ['name','email','phone'])if(!data[key])throw Error('Complete the required '+key+' field.');
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))throw Error('Enter a valid email address.');
 if(!/^[0-9+\-()\s]{7,30}$/.test(data.phone))throw Error('Enter a valid phone number.');
 if(data.postalCode&&!/^[A-Za-z]\d[A-Za-z][ -]?\d[A-Za-z]\d$/.test(data.postalCode))throw Error('Enter a valid Canadian postal code.');
 if(raw.consent!==true)throw Error('Application review consent is required.');
 const resume=raw.resume;
 if(resume!=null){if(resume.type!=='application/pdf'||!Number.isInteger(resume.size)||resume.size<5||resume.size>resumeMaxBytes)throw Error('Choose a PDF resume up to 5 MB.');data.resume={type:'application/pdf',size:resume.size};}
 if(!data.resume&&data.experience.length<40)throw Error('Add a PDF resume or answer the experience question in at least 40 characters. New applicants are welcome.');
 data.consent=true;return data;
}
export function contractorRecord(data){return {business:data.name,name:data.name,email:data.email,phone:data.phone,base:data.city,province:'BC',postalCode:data.postalCode,areas:data.areas,interest:'Current Lower Mainland / Fraser Valley support',response:data.response,availability:data.availability,services:'Individual shoveler application. Transport: '+data.transport,insuranceStatus:'To discuss before any work',autoCoverage:'Not provided at application stage',worksafeStatus:'To be reviewed before any work',notes:'SHOVELER APPLICATION | Experience: '+data.experience.slice(0,700),operators:1,consent:true,equipment:[{type:'Hand-clearing crew',make:'',model:'',year:null,quantity:1,details:'One applicant. Tools: '+data.tools,photoCount:0}],shoveler:data};}

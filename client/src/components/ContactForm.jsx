import React, {useState} from 'react';
import {ArrowUpRight, CheckCircle2, LoaderCircle, Send} from 'lucide-react';
import {api} from '../lib/api.js';
const initial={name:'',email:'',subject:'',message:'',website:''};
export default function ContactForm(){
 const [fields,setFields]=useState(initial),[status,setStatus]=useState({type:'',text:''}),[busy,setBusy]=useState(false);
 const update=e=>setFields(v=>({...v,[e.target.name]:e.target.value}));
 async function submit(e){e.preventDefault();if(busy)return;setBusy(true);setStatus({type:'',text:''});
  try{const result=await api('/contact',{method:'POST',body:JSON.stringify(fields)});setStatus({type:'success',text:result.emailed?'Message received and email notification sent. Thank you!':result.saved?'Message safely received. I will get back to you.':'Thank you for reaching out.'});setFields(initial);}
  catch(error){setStatus({type:'error',text:error.message||'Could not send the message. Please try email directly.'});}
  finally{setBusy(false);}}
 return <form onSubmit={submit} className="contact-form">
  <div className="form-two"><label>Your name<input required maxLength="80" minLength="2" name="name" value={fields.name} onChange={update} placeholder="Your full name" autoComplete="name"/></label><label>Your email<input type="email" required maxLength="160" name="email" value={fields.email} onChange={update} placeholder="hello@example.com" autoComplete="email"/></label></div>
  <label>Subject<input name="subject" maxLength="100" value={fields.subject} onChange={update} placeholder="A quick hello, an opportunity, a question..."/></label>
  <label>Message<textarea name="message" required minLength="10" maxLength="3000" rows="5" value={fields.message} onChange={update} placeholder="Tell me a little about what you have in mind..."/></label>
  <div className="honeypot" aria-hidden="true"><label>Website<input name="website" value={fields.website} onChange={update} autoComplete="off" tabIndex="-1"/></label></div>
  <div className="form-bottom"><p>Every message comes to my private inbox dashboard.</p><button className="button dark" type="submit" disabled={busy}>{busy?<LoaderCircle size={18} className="spin"/>:<Send size={17}/>} {busy?'Sending...':'Send a message'} <ArrowUpRight size={17}/></button></div>
  {status.text&&<div className={`form-alert ${status.type}`} role="status">{status.type==='success'&&<CheckCircle2 size={18}/>} {status.text}</div>}
 </form>
}

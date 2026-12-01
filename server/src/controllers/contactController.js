import {saveMessage,updateMessageStatus} from '../services/storage.js';
import {emailConfigured,emailTransport} from '../services/mailer.js';
export async function contact(req,res){
 const {name,email,subject='Portfolio enquiry',message,website=''}=req.body||{};
 if(website)return res.json({ok:true,message:'Thank you.'});
 if(typeof name!=='string'||name.trim().length<2||name.length>80||typeof email!=='string'||email.length>160||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||typeof subject!=='string'||subject.length>100||typeof message!=='string'||message.trim().length<10||message.length>3000)return res.status(400).json({error:'Enter your name, valid email, and a message of at least 10 characters.'});
 try{
  const item={name:name.trim(),email:email.trim(),subject:subject.trim()||'Portfolio enquiry',message:message.trim(),emailStatus:emailConfigured()?'pending':'not_configured'};
  const id=await saveMessage(item);
  if(!emailConfigured())return res.json({ok:true,saved:true,emailed:false,notification:'not_configured',message:'Message saved in Admin Dashboard. Email notifications are not configured yet.'});
  try{await emailTransport().sendMail({from:process.env.SMTP_USER,to:process.env.CONTACT_TO||process.env.SMTP_USER,replyTo:item.email,subject:'[Portfolio] '+item.subject.replace(/[\r\n]/g,' '),text:`From: ${item.name}\nReply to: ${item.email}\nSubject: ${item.subject}\n\n${item.message}`});
   await updateMessageStatus(id,'sent');return res.json({ok:true,saved:true,emailed:true,message:'Message sent successfully. Thank you!'})
  }catch(e){console.error('SMTP sendMail error:',e);await updateMessageStatus(id,'failed');return res.json({ok:true,saved:true,emailed:false,notification:'failed',message:'Message saved in Admin Dashboard. Email notification failed; check SMTP settings.'})}
 }catch(e){console.error('Contact error:',e);return res.status(500).json({error:'Could not save message. Check backend storage and retry.'})}
}

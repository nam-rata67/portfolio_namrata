import {adminReady,secureCompare,mintToken} from '../middleware/adminAuth.js';
import {emailConfigured,emailTransport,mailError} from '../services/mailer.js';
import {removeMessage} from '../services/storage.js';
export function login(req,res){
 if(!adminReady())return res.status(503).json({error:'Admin not configured. Set ADMIN_PASSWORD and ADMIN_TOKEN (32+ chars) in server/.env, then restart backend.'});
 if(!secureCompare(req.body?.password,process.env.ADMIN_PASSWORD))return res.status(401).json({error:'Incorrect admin password.'});
 return res.json({token:mintToken()});
}
export async function testEmail(req,res){
 if(!emailConfigured())return res.status(400).json({ok:false,error:'Email not configured. Set SMTP_HOST, SMTP_USER, SMTP_PASS and CONTACT_TO.'});
 try{const transporter=emailTransport();await transporter.verify();await transporter.sendMail({from:process.env.SMTP_USER,to:process.env.CONTACT_TO||process.env.SMTP_USER,subject:'Portfolio test email — successful',text:'Your portfolio SMTP configuration is working. This is a test email from your admin dashboard.'});res.json({ok:true,message:'Test email accepted by SMTP server. Check Inbox and Spam folder.'})}
 catch(e){console.error('SMTP test failure:',e);res.status(502).json({ok:false,error:mailError(e)})}
}
export async function deleteMessage(req,res){
 if(!/^[\w-]{8,64}$/.test(req.params.id))return res.status(400).json({error:'Invalid message ID'});
 try{res.json({ok:await removeMessage(req.params.id)})}catch(e){res.status(500).json({error:'Could not delete message'})}
}

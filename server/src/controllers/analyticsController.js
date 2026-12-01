import crypto from 'node:crypto';
import {recordEvent,analytics,status} from '../services/storage.js';
import {secret,adminReady} from '../middleware/adminAuth.js';
import {emailConfigured} from '../services/mailer.js';
export async function event(req,res){
 const {type,visitorId,path='/'}=req.body||{};
 if(!['view','email_click','resume_download','social_click','project_open','lab_interaction','workbench_use','cta_click'].includes(type)||typeof visitorId!=='string'||!/^[\w-]{8,100}$/.test(visitorId)||typeof path!=='string'||path.length>150)return res.status(400).json({error:'Invalid event'});
 try{const visitor=crypto.createHmac('sha256',secret()||'local-event-salt').update(visitorId).digest('hex');const result=await recordEvent({type,visitor,path});res.json({ok:true,...result})}
 catch(e){console.error('Event:',e);res.status(500).json({error:'Failed to record event'})}
}
export async function dashboard(req,res){try{res.json({...await analytics(),...status(),emailConfigured:emailConfigured(),adminConfigured:adminReady()})}catch(e){console.error(e);res.status(500).json({error:'Could not load dashboard.'})}}
export function health(req,res){res.json({ok:true,...status(),emailConfigured:emailConfigured(),adminConfigured:adminReady()})}

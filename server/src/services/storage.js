import mongoose from 'mongoose';
import crypto from 'node:crypto';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {Event} from '../models/Event.js';
import {Message} from '../models/Message.js';

const base = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../data');
const file = path.join(base, 'portfolio-data.json');
let storageMode='file';let fallbackReason='';let queue=Promise.resolve();
async function loadFile(){try{return JSON.parse(await fs.readFile(file,'utf8'))}catch(e){if(e.code==='ENOENT')return {events:[],messages:[]};throw e}}
async function updateFile(change){
  const pending=queue.then(async()=>{
    const data=await loadFile();const result=await change(data);
    await fs.mkdir(base,{recursive:true});const temp=file+'.tmp';
    await fs.writeFile(temp,JSON.stringify(data,null,2));await fs.rename(temp,file);
    return result;
  });queue=pending.catch(()=>{});return pending;
}
async function readFile(){await queue;return loadFile()}
export async function initStorage(){
  const mode=(process.env.DATA_MODE||'auto').toLowerCase();
  if(!['auto','mongo','file'].includes(mode))throw new Error('DATA_MODE must be auto, mongo, or file');
  if(mode==='file') {storageMode='file';console.log('Storage: local JSON file (chosen DATA_MODE=file)');return}
  try{
    if(!process.env.MONGODB_URI)throw Error('MONGODB_URI is missing');
    await mongoose.connect(process.env.MONGODB_URI,{serverSelectionTimeoutMS:4000});
    storageMode='mongo';console.log('Storage: MongoDB connected successfully');
  }catch(error){
    if(mode==='mongo')throw error;
    storageMode='file';fallbackReason='MongoDB unavailable; using local JSON fallback.';
    console.warn('MongoDB not available:',error.message);
    console.warn('Using local JSON fallback. Admin dashboard will show this status.');
  }
}
export function status(){return {storage:storageMode,mongoConnected:storageMode==='mongo',fallbackReason:storageMode==='file'?fallbackReason:''}}
export async function recordEvent({type,visitor,path:route}){
  if(storageMode==='mongo'){
    
    await Event.create({type,visitor,path:route});return {deduplicated:false};
  }
  return updateFile(data=>{
    data.events.push({id:crypto.randomUUID(),type,visitor,path:route,createdAt:new Date().toISOString()});
    if(data.events.length>30000)data.events=data.events.slice(-30000);
    return {deduplicated:false};
  });
}
export async function saveMessage(data){
  if(storageMode==='mongo'){const d=await Message.create(data);return String(d._id)}
  return updateFile(db=>{const id=crypto.randomUUID();db.messages.push({_id:id,...data,createdAt:new Date().toISOString()});return id});
}
export async function updateMessageStatus(id,emailStatus){
  if(storageMode==='mongo'){await Message.findByIdAndUpdate(id,{emailStatus});return}
  return updateFile(db=>{const msg=db.messages.find(m=>m._id===id);if(msg)msg.emailStatus=emailStatus});
}
export async function removeMessage(id){
  if(storageMode==='mongo'){const result=await Message.findByIdAndDelete(id);return !!result}
  return updateFile(db=>{const before=db.messages.length;db.messages=db.messages.filter(m=>m._id!==id);return db.messages.length<before});
}
export async function analytics(){
  let events,messages;
  if(storageMode==='mongo'){
    [events,messages]=await Promise.all([Event.find().select('type visitor createdAt').lean(),Message.find().sort({createdAt:-1}).limit(100).lean()]);
  }else{
    const db=await readFile();events=db.events;messages=[...db.messages].reverse().slice(0,100);
  }
  const count=type=>events.filter(e=>e.type===type).length;
  const days=[];
  for(let i=13;i>=0;i--){const date=new Date();date.setUTCHours(0,0,0,0);date.setUTCDate(date.getUTCDate()-i);
    const dateStr=date.toISOString().slice(0,10);days.push({date:dateStr,views:events.filter(e=>e.type==='view'&&String(e.createdAt).slice(0,10)===dateStr).length});}
  return {views:count('view'),uniqueVisitors:new Set(events.filter(e=>e.type==='view').map(e=>e.visitor)).size,
    emailClicks:count('email_click'),resumeDownloads:count('resume_download'),socialClicks:count('social_click'),
    workbenchUses:count('workbench_use'),projectOpens:count('project_open'),labInteractions:count('lab_interaction'),
    messages:storageMode==='mongo'?await Message.countDocuments():((await readFile()).messages.length),
    days,recent:messages.slice(0,30).map(m=>({_id:String(m._id),name:m.name,email:m.email,subject:m.subject,message:m.message,emailStatus:m.emailStatus,createdAt:m.createdAt}))};
}

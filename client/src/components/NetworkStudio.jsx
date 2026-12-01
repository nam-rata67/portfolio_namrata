import React, {useState} from 'react';
import {ArrowRight, RotateCcw, ShieldCheck, ShieldOff, Zap} from 'lucide-react';
import {track} from '../lib/api.js';
export default function NetworkStudio(){
 const [acl,setAcl]=useState(true),[source,setSource]=useState('HR'),[result,setResult]=useState(null),[attempt,setAttempt]=useState(0);
 const destination=source==='HR'?'IT':'HR';
 function run(){const allowed=!acl;setResult({allowed,source,destination});setAttempt(n=>n+1);track('lab_interaction','network-studio');}
 function toggle(){setAcl(a=>!a);setResult(null);}
 return <div className="network-studio" aria-label="Illustrative network access simulation">
  <div className="studio-top"><span className="studio-online"><i/> Interactive network studio</span><span className="studio-id">LAB / 001</span></div>
  <div className="network-board">
   <div className={`network-node ${source==='HR'?'node-active':''}`}><span className="node-icon">HR</span><div><b>HR department</b><small>VLAN 10</small></div></div>
   <div className={`network-middle ${result?(result.allowed?'transfer-allow':'transfer-block'):''}`}><div className="network-track"><span className="line-segment"/><span className="network-router"><Zap size={22}/></span><span className="line-segment"/></div><span className="network-caption">ROUTER / ACCESS POLICY</span></div>
   <div className={`network-node ${source==='IT'?'node-active':''}`}><span className="node-icon">IT</span><div><b>IT department</b><small>VLAN 20</small></div></div>
  </div>
  <div className="studio-controls"><div className="studio-select"><span>Send packet from</span><div className="segment"><button type="button" aria-pressed={source==='HR'} className={source==='HR'?'active':''} onClick={()=>{setSource('HR');setResult(null);}}>HR</button><button type="button" aria-pressed={source==='IT'} className={source==='IT'?'active':''} onClick={()=>{setSource('IT');setResult(null);}}>IT</button></div></div><div className="studio-switch"><span>Cross-VLAN ACL</span><button type="button" className={`switch ${acl?'on':''}`} role="switch" aria-checked={acl} aria-label="Block cross-department traffic" onClick={toggle}><span/></button><b>{acl?'Blocking':'Allowing'}</b></div></div>
  <div className="studio-bottom"><button className="button lime" type="button" onClick={run}><Zap size={17}/> Send test packet <ArrowRight size={17}/></button><button type="button" className="icon-button reset" onClick={()=>{setResult(null);setSource('HR');setAcl(true)}} aria-label="Reset network studio"><RotateCcw size={18}/></button></div>
  <div className={`studio-result ${result?(result.allowed?'good':'blocked'):''}`} aria-live="polite">{!result?<><span className="result-dot"/> Choose a policy, then test the connection.</>:result.allowed?<><ShieldCheck size={18}/> Packet delivered: {result.source} → {result.destination} <span>· Demo</span></>:<><ShieldOff size={18}/> Packet blocked: {result.source} → {result.destination} <span>· Demo</span></>}</div>
  <p className="studio-note">Educational simulation of network policy behavior. No real devices are connected.</p>
 </div>;
}

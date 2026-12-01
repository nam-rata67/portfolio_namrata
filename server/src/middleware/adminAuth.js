import crypto from 'node:crypto';
export const secret=()=>process.env.ADMIN_TOKEN||process.env.SESSION_SECRET||'';
export const secureCompare=(a,b)=>{if(typeof a!=='string'||typeof b!=='string')return false;const x=Buffer.from(a),y=Buffer.from(b);return x.length===y.length&&crypto.timingSafeEqual(x,y)};
export const adminReady=()=>Boolean(process.env.ADMIN_PASSWORD&&secret().length>=32&&!process.env.ADMIN_PASSWORD.startsWith('change-')&&!process.env.ADMIN_PASSWORD.startsWith('REPLACE_')&&!secret().startsWith('change-')&&!secret().startsWith('REPLACE_'));
function sign(data){return crypto.createHmac('sha256',secret()).update(data).digest('base64url')}
export function mintToken(){const data=Buffer.from(JSON.stringify({role:'admin',exp:Date.now()+12*60*60*1000,nonce:crypto.randomBytes(8).toString('hex')})).toString('base64url');return data+'.'+sign(data)}
export function adminAuth(req,res,next){
 const token=(req.headers.authorization||'').replace(/^Bearer\s+/i,'');const [data,signature]=token.split('.');
 if(!data||!signature||!adminReady()||!secureCompare(signature,sign(data)))return res.status(401).json({error:'Admin session expired. Log in again.'});
 try{const p=JSON.parse(Buffer.from(data,'base64url').toString());if(p.role!=='admin'||Date.now()>p.exp)throw Error();next()}
 catch{return res.status(401).json({error:'Admin session expired. Log in again.'})}
}

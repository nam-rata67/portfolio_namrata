import nodemailer from 'nodemailer';
export const emailConfigured=()=>Boolean(process.env.SMTP_HOST&&process.env.SMTP_USER&&process.env.SMTP_PASS);
export function emailTransport(){return nodemailer.createTransport({
 host:process.env.SMTP_HOST,port:Number(process.env.SMTP_PORT||587),secure:Number(process.env.SMTP_PORT)===465,
 auth:{user:process.env.SMTP_USER,pass:process.env.SMTP_PASS},connectionTimeout:10000,greetingTimeout:10000,socketTimeout:12000
})}
export function mailError(e){const m=String(e?.message||e||'unknown error');
 if(/auth|username|password|credential|535|534/i.test(m))return 'Gmail login failed. Use a Google App Password, not your normal Gmail password.';
 if(/ENOTFOUND|EAI_AGAIN|DNS/i.test(m))return 'SMTP server not reachable. Check SMTP_HOST and your internet connection.';
 if(/timeout|ETIMEDOUT|ECONNREFUSED/i.test(m))return 'SMTP connection timed out. Check firewall, port and internet.';
 return 'SMTP delivery failed. See server terminal for exact error.'
}

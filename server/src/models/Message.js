import mongoose from 'mongoose';
const messageSchema = new mongoose.Schema({
  name:String,email:String,subject:String,message:String,
  emailStatus:{type:String,default:'not_configured'},createdAt:{type:Date,default:Date.now}
},{versionKey:false});


export const Message = mongoose.models.PortfolioMessage || mongoose.model('PortfolioMessage',messageSchema);

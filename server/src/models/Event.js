import mongoose from 'mongoose';
const eventSchema = new mongoose.Schema({
  type:{type:String,enum:['view','email_click','resume_download','social_click','project_open','lab_interaction','workbench_use','cta_click'],required:true},
  visitor:{type:String,required:true,index:true}, path:{type:String,default:'/'},
  createdAt:{type:Date,default:Date.now,index:true}
},{versionKey:false});
export const Event = mongoose.models.PortfolioEvent || mongoose.model('PortfolioEvent',eventSchema);

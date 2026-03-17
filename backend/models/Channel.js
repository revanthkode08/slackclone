import mongoose from "mongoose"

const channelSchema = new mongoose.Schema({

 name:{
  type:String,
  required:true
 },

 workspace:{
  type:mongoose.Schema.Types.ObjectId,
  ref:"Workspace",
  required:true
 },

 createdBy:{
  type:mongoose.Schema.Types.ObjectId,
  ref:"User"
 },

 createdAt:{
  type:Date,
  default:Date.now
 }

})

export const Channel = mongoose.model("Channel",channelSchema)
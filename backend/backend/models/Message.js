import mongoose from "mongoose"

const messageSchema = new mongoose.Schema({
  content:{
    type:String,
    required:true
  },

  sender:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"User",
    required:true
  },

  // channel message
  channel:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"Channel",
    required:false
  },

  // direct message
  receiver:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"User",
    required:false
  },

  parentMessage:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"Message",
    default:null
  }

},{
  timestamps:true
})

export const Message = mongoose.model("Message",messageSchema)
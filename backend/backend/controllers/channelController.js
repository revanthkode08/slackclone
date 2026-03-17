import { Channel } from "../models/Channel.js"

export const createChannel = async (req,res,next)=>{

 try{

  const {name, workspaceId} = req.body

  const channel = new Channel({
   name,
   workspace:workspaceId,
   createdBy:req.userId
  })

  await channel.save()

  res.status(201).json({
   message:"Channel created",
   channel
  })

 }catch(err){
  next(err)
 }

}



export const getWorkspaceChannels = async (req,res,next)=>{
 try{

  const {workspaceId} = req.params

  const channels = await Channel.find({
   workspace: workspaceId
  })

  res.json(channels)

 }catch(err){
  next(err)
 }
}
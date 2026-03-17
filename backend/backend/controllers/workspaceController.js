import { Workspace } from "../models/Workspace.js"

export const createWorkspace = async (req,res,next)=>{

 try{

  const {name} = req.body

  const workspace = new Workspace({
   name,
   owner:req.userId,
   members:[req.userId]
  })

  await workspace.save()

  res.status(201).json({
   message:"Workspace created",
   workspace
  })

 }catch(err){
  next(err)
 }

}


export const getWorkspaceChannels = async (req,res,next)=>{
 try{

  const {workspaceId} = req.params

  const channels = await Channel.find({workspace:workspaceId})

  res.json(channels)

 }catch(err){
  next(err)
 }
}
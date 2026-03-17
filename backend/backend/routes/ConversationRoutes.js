import exp from "express";
import Conversation from "../models/Conversation.js";

const router = exp.Router();

router.post("/", async (req,res)=>{

  const { senderId, receiverId } = req.body;

  try{

    let convo = await Conversation.findOne({
      members: { $all:[senderId,receiverId] }
    });

    if(!convo){
      convo = await Conversation.create({
        members:[senderId,receiverId]
      });
    }

    res.json(convo);

  }catch(err){
    res.status(500).json({message:"Error"});
  }

});

export default router;
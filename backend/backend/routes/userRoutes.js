import exp from "express";
import {User} from "../models/User.js";

const router = exp.Router();

// search users
router.get("/search", async (req,res)=>{
  try{

    const query = req.query.q;

    const users = await User.find({
      username: { $regex: query, $options: "i" }
    }).select("-password");

    res.json(users);

  }catch(err){
    res.status(500).json({message:"Server error"});
  }
});

export default router;
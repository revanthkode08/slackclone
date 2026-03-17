import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import { User } from "../models/User.js"

// REGISTER USER
export const registerUser = async (req,res,next)=>{

 try{

  const {username,email,password} = req.body

  // check if user already exists
  const userExists = await User.findOne({email})

  if(userExists){
    return res.status(400).json({
      message:"User already exists"
    })
  }

  // hash password
  const hashedPassword = await bcrypt.hash(password,10)

  // create new user
  const newUser = new User({
    username,
    email,
    password:hashedPassword
  })

  await newUser.save()

  res.status(201).json({
    message:"User registered successfully"
  })

 }catch(err){
  next(err)
 }

}


// LOGIN USER
export const loginUser = async (req,res,next)=>{

 try{

  const {email,password} = req.body

  const user = await User.findOne({email})

  if(!user){
    return res.status(400).json({
      message:"User not found"
    })
  }

  // compare password
  const isMatch = await bcrypt.compare(password,user.password)

  if(!isMatch){
    return res.status(400).json({
      message:"Invalid password"
    })
  }

  // generate token
  const token = jwt.sign(
    {userId:user._id},
    process.env.JWT_SECRET,
    {expiresIn:"1d"}
  )

  // store token in cookie
  res.cookie("token",token,{
    httpOnly:true,
    sameSite:"lax"
  })

  res.json({
    message:"Login successful",
    user:{
      id:user._id,
      username:user.username
    }
  })

 }catch(err){
  next(err)
 }

}


// LOGOUT USER
export const logoutUser = (req,res)=>{

 res.clearCookie("token")

 res.json({
  message:"Logged out successfully"
 })

}
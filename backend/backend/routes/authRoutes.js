import express from "express"
import { registerUser, loginUser, logoutUser } from "../controllers/authController.js"

const router = express.Router()

// register user
router.post("/register", registerUser)

// login user
router.post("/login", loginUser)

// logout user
router.post("/logout", logoutUser)

export default router
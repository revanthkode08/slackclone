import express from "express"
import { registerUser, loginUser, logoutUser } from "../controllers/authController.js"
import passport from "../passport/passport.js"
import jwt from "jsonwebtoken"

const router = express.Router()

// register user
router.post("/register", registerUser)

// login user
router.post("/login", loginUser)

// logout user
router.post("/logout", logoutUser)

// Google auth routes
router.get("/google", passport.authenticate("google", { scope: ["profile", "email"], session: false }));

router.get(
    "/google/callback",
    passport.authenticate("google", { session: false, failureRedirect: "http://localhost:8081/" }),
    (req, res) => {
        // generate token
        const token = jwt.sign(
            { userId: req.user._id },
            process.env.SECRET_KEY,
            { expiresIn: "1d" }
        );

        // store token in cookie
        res.cookie("token", token, {
            httpOnly: false,
            sameSite: "lax"
        });

        res.redirect("http://localhost:8081/");
    }
);

export default router
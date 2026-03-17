import exp from "express";
import { User } from "../models/User.js";
import { verifyToken } from "../middleware/verifyToken.js";

const router = exp.Router();

// get current user
router.get("/me", verifyToken, async (req, res) => {
  try {
    const user = await User.findById(req.userId).select("-password");
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// search users
router.get("/search", async (req, res) => {
  try {

    const query = req.query.q;

    const users = await User.find({
      username: { $regex: query, $options: "i" }
    }).select("-password");

    res.json(users);

  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
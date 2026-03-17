import express from "express"
import { createChannel, getWorkspaceChannels } from "../controllers/channelController.js"
import { verifyToken } from "../middleware/verifyToken.js"

const router = express.Router()

router.post("/create", verifyToken, createChannel)

router.get("/workspace/:workspaceId", verifyToken, getWorkspaceChannels)

export default router
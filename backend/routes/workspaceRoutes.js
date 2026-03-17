import express from "express"
import { createWorkspace,getWorkspaceChannels } from "../controllers/workspaceController.js"
import { verifyToken } from "../middleware/verifyToken.js"

const router = express.Router()

router.post("/create", verifyToken, createWorkspace)

router.get("/workspace/:workspaceId", verifyToken, getWorkspaceChannels)

export default router
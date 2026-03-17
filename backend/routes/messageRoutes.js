import express from "express"
import { sendMessage, getChannelMessages,replyToMessage,getThreadReplies,editMessage,deleteMessage,getDirectMessages,sendDirectMessage} from "../controllers/messageController.js"
import { verifyToken } from "../middleware/verifyToken.js"

const router = express.Router()

router.post("/send", verifyToken, sendMessage)

router.get("/channel/:channelId", verifyToken, getChannelMessages)

router.post("/reply", verifyToken, replyToMessage)

router.get("/thread/:messageId", verifyToken, getThreadReplies)

router.put("/edit/:messageId", verifyToken, editMessage)

router.delete("/delete/:messageId", verifyToken, deleteMessage)

router.post("/dm/send", verifyToken, sendDirectMessage)

router.get("/dm/:userId", verifyToken, getDirectMessages)


export default router
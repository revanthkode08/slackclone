import { Message } from "../models/Message.js"
import { Channel } from "../models/Channel.js"
import { Workspace } from "../models/Workspace.js"

export const sendMessage = async (req, res, next) => {

    try {

        const { content, channelId } = req.body

        // The frontend passes the channel name (e.g. "engineering")
        // Let's find the actual channel document to get its ObjectId
        let channel = await Channel.findOne({ name: channelId })

        // If channel doesn't exist, create it so the message can be saved
        if (!channel) {
            let workspace = await Workspace.findOne();
            if (!workspace) {
                workspace = new Workspace({ name: "Default Workspace", owner: req.userId });
                await workspace.save();
            }
            channel = new Channel({
                name: channelId,
                workspace: workspace._id,
                createdBy: req.userId
            })
            await channel.save()
        }

        const message = new Message({
            content,
            sender: req.userId,
            channel: channel._id
        })

        await message.save()

        const populatedMessage = await Message.findById(message._id).populate("sender", "username profilePic");

        res.status(201).json({
            message: "Message sent",
            data: populatedMessage
        })

    } catch (err) {
        next(err)
    }

}



export const getChannelMessages = async (req, res, next) => {

    try {

        const { channelId } = req.params

        // Find channel by name
        const channel = await Channel.findOne({ name: channelId })

        if (!channel) {
            // Return empty array if channel hasn't been created yet
            return res.json([])
        }

        const messages = await Message.find({ channel: channel._id })
            .populate("sender", "username")
            .sort({ createdAt: 1 })

        res.json(messages)

    } catch (err) {
        next(err)
    }

}




export const replyToMessage = async (req, res, next) => {

    try {

        const { content, parentMessageId, channelId } = req.body

        const reply = new Message({
            content,
            sender: req.userId,
            channel: channelId,
            parentMessage: parentMessageId
        })

        await reply.save()

        res.status(201).json({
            message: "Reply added",
            data: reply
        })

    } catch (err) {
        next(err)
    }

}



export const getThreadReplies = async (req, res, next) => {

    try {

        const { messageId } = req.params

        const replies = await Message.find({
            parentMessage: messageId
        })
            .populate("sender", "username")
            .sort({ createdAt: 1 })

        res.json(replies)

    } catch (err) {
        next(err)
    }

}


export const editMessage = async (req, res, next) => {
    try {

        const { messageId } = req.params
        const { content } = req.body

        const message = await Message.findById(messageId)

        if (!message) {
            return res.status(404).json({ message: "Message not found" })
        }

        if (message.sender.toString() !== req.userId) {
            return res.status(403).json({ message: "Not allowed" })
        }

        message.content = content
        await message.save()

        res.json({ message: "Message updated", data: message })

    } catch (err) {
        next(err)
    }
}



export const deleteMessage = async (req, res, next) => {
    try {

        const { messageId } = req.params

        const message = await Message.findById(messageId)

        if (!message) {
            return res.status(404).json({ message: "Message not found" })
        }

        if (message.sender.toString() !== req.userId) {
            return res.status(403).json({ message: "Not allowed" })
        }

        await Message.findByIdAndDelete(messageId)

        res.json({ message: "Message deleted" })

    } catch (err) {
        next(err)
    }
}



export const sendDirectMessage = async (req, res, next) => {
    try {

        const { receiverId, content } = req.body

        const message = new Message({
            content,
            sender: req.userId,
            receiver: receiverId
        })

        await message.save()

        const populatedMessage = await Message.findById(message._id).populate("sender", "username profilePic");

        res.status(201).json({
            message: "Direct message sent",
            data: populatedMessage
        })

    } catch (err) {
        next(err)
    }
    console.log("BODY:", req.body);
}


export const getDirectMessages = async (req, res, next) => {
    try {

        const { userId } = req.params
        const currentUser = req.userId

        const messages = await Message.find({
            $or: [
                { sender: currentUser, receiver: userId },
                { sender: userId, receiver: currentUser }
            ]
        })
            .populate("sender", "username")
            .sort({ createdAt: 1 })

        res.json(messages)

    } catch (err) {
        next(err)
    }
}


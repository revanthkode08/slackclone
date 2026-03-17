export const socketHandler = (io) => {

  const onlineUsers = new Map()

  io.on("connection", (socket) => {

    console.log("User connected:", socket.id)


    // USER ONLINE
    socket.on("userOnline", (userId) => {
      onlineUsers.set(userId, socket.id)
      console.log("Online users:", onlineUsers)
    })


    // JOIN CHANNEL
    socket.on("joinChannel", (channelId) => {
      socket.join(channelId)
      console.log(`Socket ${socket.id} joined channel ${channelId}`)
    })


    // SEND CHANNEL MESSAGE
    socket.on("sendMessage", (data) => {

      io.to(data.channelId).emit("receiveMessage", data)

    })


    // EDIT MESSAGE
    socket.on("editMessage", (data) => {

      io.to(data.channelId).emit("messageEdited", data)

    })


    // DELETE MESSAGE
    socket.on("deleteMessage", (data) => {

      io.to(data.channelId).emit("messageDeleted", data)

    })


    // TYPING INDICATOR
    socket.on("typing", (data) => {

      socket.to(data.channelId).emit("userTyping", data)

    })


    // DIRECT MESSAGE
    socket.on("sendDM", (data) => {

      const receiverSocket = onlineUsers.get(data.receiver)

      if (receiverSocket) {
        io.to(receiverSocket).emit("receiveDM", data)
      }

    })


    // DISCONNECT
    socket.on("disconnect", () => {

      console.log("User disconnected:", socket.id)

      for (let [userId, socketId] of onlineUsers) {
        if (socketId === socket.id) {
          onlineUsers.delete(userId)
        }
      }

    })

  })

}
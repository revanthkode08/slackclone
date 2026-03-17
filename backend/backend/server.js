import exp from "express";
import cors from "cors";
import { connect } from "mongoose";
import { config } from "dotenv";
import cookieParser from "cookie-parser";
import http from "http";
import { Server } from "socket.io";

import authRoutes from "./routes/authRoutes.js";
import testRoutes from "./routes/testRoutes.js";
import messageRoutes from "./routes/messageRoutes.js";
import { socketHandler } from "./socket/socketHandler.js";
import workspaceRoutes from "./routes/workspaceRoutes.js";
import channelRoutes from "./routes/channelRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import conversationRoutes from "./routes/ConversationRoutes.js";
import passport from "./passport/passport.js";
import path from "path";
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

config({ path: path.join(__dirname, ".env") });

const app = exp();

// create http server
const server = http.createServer(app);

// create socket server
const io = new Server(server, {
  cors: {
    origin: "http://localhost:8081",
    credentials: true,
  },
});

// initialize socket handler
socketHandler(io);

// CORS
app.use(
  cors({
    origin: ["http://localhost:8081"],
    credentials: true,
  }),
);

app.use(exp.json());
app.use(cookieParser());
app.use(passport.initialize());

// routes
app.use("/auth", authRoutes);
app.use("/workspace", workspaceRoutes);
app.use("/channel", channelRoutes);
app.use("/test", testRoutes);
app.use("/message", messageRoutes);
app.use("/user", userRoutes);
app.use("/conversation", conversationRoutes);
app.use("/message", messageRoutes);
// DB connect
async function connectDB() {
  try {
    await connect(process.env.DB_URL);
    console.log("DB connected");

    const port = process.env.PORT || 4000;

    server.listen(port, () => {
      console.log(`Server running on ${port}`);
    });
  } catch (err) {
    console.log(err);
  }
}

connectDB();

import express from "express";
import dotenv from "dotenv";
import http from "http";
dotenv.config();
import connectDB from "./config/db.js";
import cors from "cors";
import authRoutes from "./Routes/authRoute.js";
import cookieParser from "cookie-parser";
import { Server } from "socket.io";
import messageRoute from "./Routes/messageRoute.js";
import friendRoutes from "./Routes/friendRoutes.js";
// import { socket } from "socket.io";
const app = express();
app.use(express.json());
connectDB();
app.use(
  cors({
    origin: "http://localhost:5173", // Adjust this to your frontend URL
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);
app.use(cookieParser());
app.use("/api/auth", authRoutes);
app.use("/api/msg", messageRoute);
app.use("/api/friends", friendRoutes);

app.get("/", (req, res) => {
  res.send("Hello World!");
});
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

const server = http.createServer(app);
export const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173", // Adjust this to your frontend URL
    methods: ["GET", "POST"],
    // credentials: true,
  },
});

io.on("connection", (socket) => {
  console.log("A user connected:", socket.id);
  // io.emit("welcome", `Welcome to the chat, user ${socket.id}`);

  socket.on("message", messageRoute);
});

server.listen(process.env.PORT || 3000, () => {
  console.log(`Server is running on port ${process.env.PORT || 3000}`);
});

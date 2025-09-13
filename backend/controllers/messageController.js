// import { Socket } from "socket.io";
import User from "../Models/UserModel.js";
import { Server } from "socket.io";
import { io } from "../server.js";
export const sendMsg = (req, res) => {
  // const { message } = req.body;
  io.on("message", (message) => {
    console.log("Message received:", message);
    // Broadcast the message to all connected clients
    io.emit("message", message);
  });
  return res.status(200).json({ message: "Message sent successfully" });
};

export const getUsers = async (req, res) => {
  try {
    const loggedIn = req.user._id;
    const filtered = await User.find({ _id: { $ne: loggedIn } });
    // console.log(filtered);
    return res.status(200).json(filtered);
  } catch (error) {
    console.error("Error retrieving users:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

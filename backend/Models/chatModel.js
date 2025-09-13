import mongoose from "mongoose";

const chatSchema = new mongoose.Schema(
  {
    participants: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
    lastMessage: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

const chatModel = mongoose.model("ChatModel", chatSchema);
export default chatModel;

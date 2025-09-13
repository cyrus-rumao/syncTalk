import express from "express";
import { sendMsg, getUsers } from "../Controllers/messageController.js";
import { ProtectRoute } from "../middlewares/Auth.js";
const router = express.Router();

router.post("/send-msg", sendMsg);
router.get("/users", ProtectRoute, getUsers);
export default router;

import express from 'express';
import { getMessages, getAllChats } from '../controllers/messageController.js';
import { ProtectRoute } from '../middlewares/Auth.js';
const router = express.Router();

router.get('/:friendId', ProtectRoute, getMessages);
router.get('/user/chats', ProtectRoute, getAllChats);
export default router;

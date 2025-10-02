import express from 'express';
import { getMessages } from '../Controllers/messageController.js';
import { ProtectRoute } from '../middlewares/Auth.js';
const router = express.Router();

router.get('/:friendId', ProtectRoute, getMessages);
export default router;

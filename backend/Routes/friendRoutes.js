import { Router } from 'express';
import express from 'express';
import { ProtectRoute } from '../middlewares/Auth.js';
import {
	addFriend,
	getPendingRequests,
	getIncomingRequests,
	acceptFriendRequest,
  rejectFriendRequest,
  getFriends
} from '../controllers/friendController.js';

const router = express.Router();
console.log('Friend route loaded');

router.get('/list', ProtectRoute, getFriends)
router.post('/add', ProtectRoute, addFriend);
router.get('/pending-requests', ProtectRoute, getPendingRequests);
router.get('/incoming-requests', ProtectRoute, getIncomingRequests);
router.post('/accept', ProtectRoute, acceptFriendRequest);
router.post('/reject', ProtectRoute, rejectFriendRequest);
export default router;

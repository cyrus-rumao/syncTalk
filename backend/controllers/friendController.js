import { redis } from '../config/redis.js';
import User from '../Models/UserModel.js';
import { getProfile } from './authController.js';
export const addFriend = async (req, res) => {
	// console.log(req.body);
	// console.log('Request User: ', req.user.id);

	const { emailToAdd, currentUser } = req.body;
	// console.log('emailToAdd', emailToAdd);

	const isAUser = await User.findOne({ email: emailToAdd });
	if (!isAUser) {
		return res.status(404).json({ message: 'User not found' });
	}
	if (isAUser._id.equals(req.user.id)) {
		return res
			.status(400)
			.json({ message: 'You cannot add yourself as a friend' });
	}
	const isAlreadyFriend = isAUser.friends.includes(req.user.id);
	if (isAlreadyFriend) {
		return res.status(400).json({ message: 'User is already your friend' });
	}

	const alreadyRequested = await redis.get(
		`friendRequest:${isAUser._id}:${req.user.id}`
	);
	if (alreadyRequested) {
		return res.status(400).json({ message: 'Friend request already sent' });
	}
	const data = JSON.stringify({
		id: isAUser._id,
		name: isAUser.name,
		email: isAUser.email,
	});
	await redis.sadd(`friendRequest:${req.user.id}`, data);
	await redis.sadd(
		`incomingRequest:${isAUser._id}`,
		JSON.stringify({
			id: req.user.id,
			name: req.user.name,
			email: req.user.email,
		})
	);
};

export const getPendingRequests = async (req, res) => {
	console.log('Pending Requests loaded');
	const userId = req.user.id;

	try {
		// Get all receiver IDs this user has sent requests to
		const receiverIds = await redis.smembers(`friendRequest:${userId}`);

		if (!receiverIds.length) {
			return res.status(200).json([]);
		}

		// Build the response objects
		const requests = receiverIds
			.map((toUserId) => {
				try {
					return JSON.parse(toUserId);
				} catch (e) {
					console.log('Some Error in pending requests parsing');
					return null;
				}
			})
			.filter(Boolean);

		console.log('Requests:', requests);
		return res.status(200).json(requests);
	} catch (error) {
		console.error(error);
		return res.status(500).json({ message: 'Internal Server Error' });
	}
};
export const getIncomingRequests = async (req, res) => {
	try {
		const userId = req.user.id;

		// Get all requests where this user is the receiver
		const rawRequests = await redis.smembers(`incomingRequest:${userId}`);

		if (!rawRequests || rawRequests.length === 0) {
			return res.status(200).json([]);
		}

		// Parse JSON strings back to objects
		const requests = rawRequests.map((reqStr) => JSON.parse(reqStr));

		return res.status(200).json(requests);
	} catch (error) {
		console.error('❌ Error fetching incoming requests:', error);
		return res.status(500).json({ message: 'Internal Server Error' });
	}
};

export const acceptFriendRequest = async (req, res) => {
	const { requestId } = req.body;
	const receiverId = req.user.id;
	console.log('Accepting request from:', requestId);
	await redis.del(`incomingRequest:${receiverId}`);
	await redis.del(`friendRequest:${requestId}`);
	await User.findByIdAndUpdate(receiverId, {
		$addToSet: { friends: requestId },
	});

	await User.findByIdAndUpdate(requestId, {
		$addToSet: { friends: receiverId },
	});

	console.log("Added Friend to User's friend list");
};
export const rejectFriendRequest = async (req, res) => {
	const { requestId } = req.body;
	console.log('Rejecting request from:', requestId);
	await redis.del(`incomingRequest:${req.user.id}`);
	await redis.del(`friendRequest:${requestId}`);
};

export const getFriends = async (req, res) => {
	try {
		const userId = req.user.id;
		const user = await User.findById(userId).populate('friends', 'name email');
		if (!user) {
			return res.status(404).json({ message: 'User not found' });
		}
		console.log(user.friends);
		return res.status(200).json(user.friends);
	} catch (error) {
		console.error('❌ Error fetching friends:', error);
		return res.status(500).json({ message: 'Internal Server Error' });
	}
};

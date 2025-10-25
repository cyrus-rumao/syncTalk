import Message from '../Models/messageModel.js';
import User from '../Models/UserModel.js';
import mongoose from 'mongoose';
export const saveMessage = async (friendId, senderId, message) => {
	const msg = new Message({
		sender: senderId,
		receiver: friendId,
		content: message,
		timestamp: new Date(),
	});
	await msg.save();
	return {
		id: msg._id,
		text: msg.content,
		sender: msg.sender.toString(), // raw sender ID
		receiver: msg.receiver.toString(), // raw receiver ID
		time: new Date(msg.timestamp).toLocaleTimeString([], {
			hour: '2-digit',
			minute: '2-digit',
		}),
	};
};

export const getMessages = async (req, res) => {
	try {
		const { friendId } = req.params;
		const messages = await Message.find({
			$or: [
				{
					sender: req.user.id,
					receiver: friendId,
				},
				{
					sender: friendId,
					receiver: req.user.id,
				},
			],
		}).sort({ timestamp: 1 });
		// console.log(messages);
		const formatted = messages.map((msg) => ({
			id: msg._id,
			text: msg.content,
			sender: msg.sender.toString(), // raw sender ID
			receiver: msg.receiver.toString(), // raw receiver ID
			time: new Date(msg.timestamp).toLocaleTimeString([], {
				hour: '2-digit',
				minute: '2-digit',
			}),
		}));
		console.log(formatted);
		res.json(formatted);
	} catch (error) {
		console.log(error);
		res.status(500).json({ message: 'tmkc Server Error' });
	}
};

export const getAllChats = async (req, res) => {
	try {
		const userId = req.user.id;

		const messages = await Message.find({
			$or: [{ sender: userId }, { receiver: userId }],
		})
			.sort({ timestamp: -1 })
			.populate('sender', 'name')
			.populate('receiver', 'name');

		const chatMap = new Map();

		for (const msg of messages) {
			const otherUser =
				msg.sender._id.toString() === userId ? msg.receiver : msg.sender;
			// console.log('Other user is: ', otherUser);
			if (!chatMap.has(otherUser._id.toString())) {
				chatMap.set(otherUser._id.toString(), {
					name: otherUser.name,
					email: otherUser._id.email || 'No Email',
					otherId: otherUser._id.toString(),
					lastMessage: msg.content,
					time: new Date(msg.timestamp).toLocaleTimeString([], {
						hour: '2-digit',
						minute: '2-digit',
						hour12: true,
					}),
				});
			}
		}

		res.json(Array.from(chatMap.values()));
	} catch (error) {
		console.error('Error fetching chats:', error);
		res.status(500).json({ message: 'Internal Server Error' });
	}
};

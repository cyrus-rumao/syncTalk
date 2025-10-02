import Message from '../Models/messageModel.js';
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
		res.status(500).json({ message: 'Internal Server Error' });
	}
};

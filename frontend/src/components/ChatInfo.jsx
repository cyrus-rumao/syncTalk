import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const ChatInfo = ({ chats, onChatSelect }) => {
	const navigate = useNavigate();
	const [chat, setChat] = useState(null);

	const handleChatClick = (selectedChat) => {
		const newChat = {
			name: selectedChat.name || 'Unknown',
			email: selectedChat.email || 'No email',
			_id: selectedChat._id || selectedChat.otherId || '',
		};
		setChat(newChat);
		if (onChatSelect) onChatSelect(newChat);
		console.log('new Chat is ', newChat);
		navigate(`/chat/${newChat._id}`, { state: { friend: newChat } });
	};

	return (
		<div className="w-full h-full bg-transparent text-gray-800 p-3 overflow-y-auto scrollbar-thin scrollbar-thumb-blue-300 scrollbar-track-transparent">
			{chats && chats.length > 0 ? (
				chats.map((chatItem, index) => (
					<div
						key={index}
						onClick={() => handleChatClick(chatItem)}
						className="flex items-center gap-3 p-3 mb-2 rounded-2xl cursor-pointer 
						bg-white/5 hover:bg-white/20 border border-white/10 transition-all duration-200 backdrop-blur-lg shadow-sm">
						{/* Profile Circle */}
						<div
							className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold
							bg-blue-700 text-blue-100 border border-blue-300/30">
							{chatItem.name ? chatItem.name[0].toUpperCase() : '?'}
						</div>

						{/* Chat Info */}
						<div className="flex flex-col flex-1 min-w-0">
							<p className="font-medium text-sm truncate text-gray-900">
								{chatItem.name}
							</p>
							<p className="text-gray-900/70 text-xs truncate">
								{chatItem.lastMessage || 'No messages yet'}
							</p>
						</div>

						{/* Timestamp */}
						{chatItem.time && (
							<p className="text-xs text-gray-500/60 whitespace-nowrap">
								{chatItem.time}
							</p>
						)}
					</div>
				))
			) : (
				<div className="flex flex-col items-center justify-center h-full text-blue-200/60">
					<p className="text-sm">No chats yet 💬</p>
				</div>
			)}
		</div>
	);
};

export default ChatInfo;

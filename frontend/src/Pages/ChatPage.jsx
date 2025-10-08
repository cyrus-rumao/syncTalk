import React, { useState, useEffect, useRef, useLayoutEffect } from 'react';
import { Send, MessageCircle } from 'lucide-react';
import SenderMessage from '../components/Sender';
import ReceiverMessage from '../components/Receiver';
import UserInfo from '../components/Userinfo';
import Spinner from '../components/Spinner';
import { useLocation, useParams } from 'react-router-dom';
import { useSocket } from '../../lib/SocketContext';
import { useAuth } from '../../lib/AuthContext';
import axiosInstance from '../../lib/axiosInstance';

const ChatInterface = () => {
	const { user } = useAuth();
	const { state } = useLocation();
	const currentFriend = state?.friend;
	const { friendId } = useParams();
	console.log(typeof friendId);
	const socket = useSocket();

	const [messages, setMessages] = useState([]);
	console.log(messages);
	const [inputText, setInputText] = useState('');
	const messagesContainerRef = useRef(null);
	const messagesEndRef = useRef(null);

	if (!socket) return <Spinner />;

	// Scroll to bottom whenever messages change
	useLayoutEffect(() => {
		messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
	}, [messages]);

	useEffect(() => {
		if (!socket) return;

		// Register user when socket connects
		const registerUser = () => {
			socket.emit('register', { userId: user._id });
		};

		if (socket.connected) registerUser();
		socket.on('connect', registerUser);

		const joinRoom = () => {
			socket.emit('joinRoom', {
				friendId: friendId.toString(),
				userId: user._id,
			});
		};

		joinRoom();

		const getMessages = async () => {
			const { data } = await axiosInstance.get(`/msg/${friendId}`);
			const formatted = data.map((msg) => ({
				...msg,
				type: msg.sender === user._id ? 'sender' : 'receiver',
			}));
			setMessages(formatted);
		};
		getMessages();

		const handleMessage = (msg) => {
			console.log('Received message:', msg);
			setMessages((prev) => [
				...prev,
				{
					...msg,
					type: msg.sender === user._id ? 'sender' : 'receiver',
				},
			]);
		};

		socket.on('receiveMessage', handleMessage);

		return () => {
			socket.off('connect', registerUser);
			socket.off('receiveMessage', handleMessage);
		};
	}, [socket, friendId, user._id]);

	const handleSend = () => {
		if (!inputText.trim()) return;

		socket.emit('sendMessage', {
			friendId,
			senderId: user._id,
			message: inputText,
		});
		setInputText('');
	};

	const handleKeyPress = (e) => {
		if (e.key === 'Enter' && !e.shiftKey) {
			e.preventDefault();
			handleSend();
		}
	};
	if (messages.length === 0) {
		return (
			<>
				{/* Chat area */}

				<div className="flex flex-col h-screen bg-gray-100">
					{/* User Info */}
					<UserInfo
						name={currentFriend?.name || 'Unknown User'}
						email={currentFriend?.email || 'unknown'}
						avatar={
							currentFriend?.name?.trim()?.charAt(0)?.toUpperCase() || 'U'
						}
					/>

					<div className="flex-1 flex flex-col items-center justify-center text-gray-400">
						<MessageCircle
							size={64}
							className="mb-4 opacity-50"
						/>
						<h2 className="text-lg font-semibold">No messages yet</h2>
						<p className="text-sm text-gray-500 mt-1">
							Start the conversation and break the silence!
						</p>
					</div>

					{/* Input */}
					<div className="bg-white border-t border-gray-200 p-4">
						<div className="flex gap-2 items-end">
							<input
								value={inputText}
								onChange={(e) => setInputText(e.target.value)}
								onKeyDown={handleKeyPress}
								placeholder="Type a message..."
								className="flex-1 text-black border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
								rows={1}
								style={{ minHeight: 40, maxHeight: 120 }}
							/>
							<button
								onClick={handleSend}
								className="bg-blue-500 hover:bg-blue-600 text-white rounded-lg flex items-center justify-center transition-colors"
								style={{ height: 40, width: 40 }}>
								<Send size={20} />
							</button>
						</div>
					</div>
				</div>
			</>
		);
	} else {
		return (
			<div className="flex flex-col h-screen bg-gray-100">
				{/* User Info */}
				<UserInfo
					name={currentFriend?.name || 'Unknown User'}
					email={currentFriend?.email || 'unknown'}
					avatar={currentFriend?.name?.trim()?.charAt(0)?.toUpperCase() || 'U'}
				/>

				{/* Chat messages */}
				<div
					ref={messagesContainerRef}
					className="flex-1 overflow-y-auto p-4 space-y-2">
					{messages.map((msg) =>
						msg.type === 'sender' ? (
							<SenderMessage
								key={msg.id}
								message={msg.text}
								time={msg.time}
							/>
						) : (
							<ReceiverMessage
								key={msg.id}
								message={msg.text}
								time={msg.time}
							/>
						)
					)}
					<div ref={messagesEndRef} />
				</div>

				{/* Input */}
				<div className="bg-white border-t border-gray-200 p-4">
					<div className="flex gap-2 items-end">
						<input
							value={inputText}
							onChange={(e) => setInputText(e.target.value)}
							onKeyDown={handleKeyPress}
							placeholder="Type a message..."
							className="flex-1 text-black border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
							rows={1}
							style={{ minHeight: 40, maxHeight: 120 }}
						/>
						<button
							onClick={handleSend}
							className="bg-blue-500 hover:bg-blue-600 text-white rounded-lg flex items-center justify-center transition-colors"
							style={{ height: 40, width: 40 }}>
							<Send size={20} />
						</button>
					</div>
				</div>
			</div>
		);
	}
};

export default ChatInterface;

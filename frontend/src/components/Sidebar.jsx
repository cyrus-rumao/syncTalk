import React, { useEffect, useState } from 'react';
import { User2, Plus, BarChart, Settings } from 'lucide-react';
import { Link } from 'react-router-dom';
import SignoutButton from './SignoutButton';
import UserButton from './UserButton';
import MiniSidebar from './MiniSidebar';
import ChatInfo from './ChatInfo';
import axiosInstance from '../../lib/axiosInstance';
const Sidebar = () => {
	const [chats, setChats] = useState([]);
	useEffect(() => {
		const fetchChats = async () => {
			try {
				const chats = await axiosInstance.get('/msg/user/chats');
				console.log('Chats: ', chats.data);
				setChats(chats.data);
			} catch (error) {
				console.log(error);
			}
		};
		fetchChats();
	}, []);

	return (
		<div className="flex h-screen bg-gradient-to-br from-[#dbeafe] via-[#e0f2fe] to-[#f0f9ff]">
			{/* Left Mini Sidebar */}
			<MiniSidebar />

			{/* Main Sidebar */}
			<div className="min-w-80 ml-16 bg-white/10 backdrop-blur-2xl border-r border-white/20 text-gray-100 flex flex-col shadow-[0_4px_20px_rgba(0,0,0,0.25)] transition-all duration-300">
				<div className="p-6 text-2xl font-extrabold tracking-tight text-blue-700 border-b border-white/20 flex items-center justify-between">
					<span>Chats</span>
					<Plus
						size={22}
						className="text-blue-400 hover:text-blue-500 cursor-pointer transition"
					/>
				</div>
				<ChatInfo chats={chats} />
			</div>
		</div>
	);
};

export default Sidebar;

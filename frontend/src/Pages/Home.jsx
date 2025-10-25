import React from 'react';
// import { useState, useEffect } from 'react';
import {
	MessageCircle,
	Users,
	Settings,
	Search,
	PlusCircle,
} from 'lucide-react';

const Home = () => {
	return (
		<div className="w-full h-screen bg-gradient-to-br from-[#dbeafe] via-[#e0f2fe] to-[#f0f9ff] flex p-6">
			{/* Sidebar */}
			

			{/* Main Content */}
			<div className="flex-1 flex flex-col ml-6 rounded-3xl bg-white/70 backdrop-blur-xl shadow-lg p-8 relative">
				{/* Header */}
				<div className="flex justify-between items-center mb-6">
					<h1 className="text-3xl font-bold text-gray-800">Welcome Back 👋</h1>
					
				</div>

				{/* Empty Chat Display */}
				<div className="flex-1 flex flex-col justify-center items-center text-center">
					<MessageCircle
						size={70}
						className="text-blue-400 mb-4 animate-bounce"
					/>
					<h2 className="text-2xl font-semibold text-gray-700 mb-2">
						No chats yet 😴
					</h2>
					<p className="text-gray-500 max-w-sm">
						Start a new conversation with your friends and make your inbox look
						alive again!
					</p>
				</div>

				{/* Footer */}
				<div className="absolute bottom-4 right-4 text-gray-400 text-sm">
					Made with 💙 by You
				</div>
			</div>
		</div>
	);
};

export default Home;

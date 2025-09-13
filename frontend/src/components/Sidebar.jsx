import React, { useEffect } from 'react';
import {
	Home,
	User,
	Settings,
	LogOut,
	BarChart,
	User2,
	Plus,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import SignoutButton from './SignoutButton';
import UserButton from './UserButton';
const Sidebar = () => {
	useEffect(() => {}, []);
	return (
		<div className="h-screen min-w-64 bg-gradient-to-b from-gray-900 to-gray-800 text-white flex flex-col shadow-xl">
			{/* Logo */}
			<div className="p-6 text-2xl font-extrabold tracking-tight">
				MyApp<span className="text-gray-400">.</span>
			</div>

			{/* Nav Links */}
			<nav className="flex-1 px-4 space-y-2">
				<Link
					to="/friends"
					className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-700 transition">
					<User2 size={20} /> <span>Friends</span>
				</Link>
				<Link
					to="/add-friend"
					className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-700 transition">
					<Plus size={20} /> <span>Add Friend</span>
				</Link>
				<Link
					to="/requests"
					className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-700 transition">
					<BarChart size={20} /> <span>Friend Requests</span>
				</Link>
				<Link
					to="/settings"
					className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-700 transition">
					<Settings size={20} /> <span>Settings</span>
				</Link>
			</nav>

			{/* Bottom Action */}
			<UserButton />
			<SignoutButton />
		</div>
	);
};

export default Sidebar;

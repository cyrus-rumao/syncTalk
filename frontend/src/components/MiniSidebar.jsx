import { useState } from 'react';
import { Users, UserPlus, UserCheck, Menu } from 'lucide-react';
import { Link } from 'react-router-dom';
import SignoutButton from './SignoutButton.jsx';

const MiniSidebar = () => {
	
	const [open, setOpen] = useState(false);
	return (
		<div
			className={`h-screen absolute z-50 left-0 top-0 bg-white/10 backdrop-blur-2xl text-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.3)] flex  justify-between border-r border-white/20 transition-all duration-100 ${
				open ? 'w-48' : 'w-16 flex'
			}`}>
			{/* Top Menu Button */}
			<div>
				<button
					onClick={() => setOpen(!open)}
					className="p-3 flex flex-row items-center w-full hover:bg-white/20 rounded-r-2xl transition duration-900">
					<Menu className="w-6 h-6 ml-2 text-gray-900" />
					{open && (
						<span className="ml-3 font-semibold text-sm text-gray-900">
							Menu
						</span>
					)}
				</button>

				{/* Menu Items */}
				<div className="mt-4 space-y-2 ml-2">
					<Link
						to="/friends"
						className="flex flex-row items-center p-3 hover:bg-white/20 w-full rounded-r-2xl transition-all duration-900 group">
						<Users className="w-6 h-6 text-gray-800 group-hover:scale-110 transition-transform" />
						{open && (
							<span className="ml-3 text-sm font-semibold text-gray-800">
								Friends
							</span>
						)}
					</Link>

					<Link
						to="/add-friend"
						className="flex flex-row items-center p-3 hover:bg-white/20 w-full rounded-r-2xl transition-all duration-900 group">
						<UserPlus className="w-6 h-6 text-green-400 group-hover:scale-110 transition-transform" />
						{open && (
							<span className="ml-3  text-sm font-semibold text-gray-900 whitespace-nowrap">
								Add Friend
							</span>
						)}
					</Link>

					<Link
						to="/requests"
						className="flex items-center p-3 hover:bg-white/20 w-full rounded-r-2xl transition-all duration-900 group">
						<UserCheck className="w-6 h-6 text-yellow-400 group-hover:scale-110 transition-transform" />
						{open && (
							<span className="ml-3 text-sm font-semibold text-gray-900">
								Requests
							</span>
						)}
					</Link>
				</div>
			</div>

			{/* Bottom Logout */}
			<div className="border-t absolute bottom-0 border-white/20 mt-3 ">
				<SignoutButton open={open} />
			</div>
		</div>
	);
};

export default MiniSidebar;

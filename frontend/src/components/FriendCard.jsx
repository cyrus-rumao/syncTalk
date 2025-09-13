import { User } from 'lucide-react';

const FriendCard = ({ friend, onClick }) => {
	return (
		<button
			onClick={onClick}
			className="w-full flex items-center gap-3 px-5 py-3 text-left transition-colors hover:bg-gray-50 focus:outline-none focus:bg-gray-100">
			{/* Avatar */}
			<div className="relative">
				<div className="flex items-center justify-center w-10 h-10 rounded-full bg-indigo-100">
					<User className="w-5 h-5 text-indigo-600" />
				</div>
				{/* Online indicator (optional, can toggle based on status) */}
				{/* <span className="absolute bottom-0 right-0 block w-2.5 h-2.5 rounded-full bg-green-500 ring-2 ring-white"></span> */}
			</div>

			{/* Info */}
			<div className="flex flex-col">
				<span className="text-sm font-medium text-gray-900">{friend.name}</span>
				<span className="text-xs text-gray-500">{friend.email}</span>
			</div>
		</button>
	);
};

export default FriendCard;

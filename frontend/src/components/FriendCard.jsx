import { User } from 'lucide-react';
// import { use } from 'react';
import { useNavigate } from 'react-router-dom';
const FriendCard = ({ friend }) => {
	const navigate = useNavigate();
	console.log(friend._id);
	return (
		<button
			onClick={() => navigate(`/chat/${friend._id}`, { state: { friend } })}
			className="w-full flex items-center gap-4 px-6 py-4 transition-all duration-200 hover:bg-blue-50 focus:bg-blue-100 active:scale-[0.99]">
			<div className="relative flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-blue-200 to-indigo-200 text-white shadow-md">
				<User className="w-6 h-6 text-gray-700" />
				<span className="absolute bottom-1 right-1 block w-3 h-3 bg-green-500 border-2 border-white rounded-full"></span>
			</div>
			<div className="flex flex-col items-start">
				<span className="text-sm font-semibold text-gray-800">
					{friend.name}
				</span>
				<span className="text-xs text-gray-500">{friend.email}</span>
			</div>
		</button>
	);
};

export default FriendCard;

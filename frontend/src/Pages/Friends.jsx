import { useEffect, useState } from 'react';
import axiosInstance from '../../lib/axiosInstance';
import FriendCard from '../components/FriendCard';

const FriendsList = ({ onOpenChat }) => {
	const [friends, setFriends] = useState([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		const fetchFriends = async () => {
			try {
				const res = await axiosInstance.get('/friends/list');
				setFriends(res.data); // expecting [{id, name, email}, ...]
			} catch (err) {
				console.error('❌ Error fetching friends:', err);
			} finally {
				setLoading(false);
			}
		};
		fetchFriends();
	}, []);

	if (loading) {
		return (
			<div className="flex justify-center items-center h-full py-20">
				<div className="animate-spin rounded-full h-10 w-10 border-t-4 border-indigo-600 border-gray-200"></div>
			</div>
		);
	}

	if (!friends.length) {
		return (
			<div className="flex flex-col items-center justify-center h-full py-20 text-center">
				<p className="text-gray-600 text-sm">No friends yet</p>
				<p className="text-xs text-gray-400 mt-1">
					Start connecting with people to begin chatting 🚀
				</p>
			</div>
		);
	}

	return (
		<div className="w-full max-w-md mx-auto bg-white/90 backdrop-blur-sm shadow-lg rounded-xl overflow-hidden border border-gray-100">
			{/* Header */}
			<div className="px-5 py-4 border-b bg-gradient-to-r from-indigo-500 to-indigo-600">
				<h2 className="text-sm font-semibold text-white tracking-wide">
					Friends
				</h2>
			</div>

			{/* List */}
			<div className="divide-y divide-gray-100">
				{friends.map((friend) => (
					<FriendCard
						key={friend.id}
						friend={friend}
						onClick={() => onOpenChat(friend)}
					/>
				))}
			</div>
		</div>
	);
};

export default FriendsList;

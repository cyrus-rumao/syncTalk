import { useEffect, useState } from 'react';
import axiosInstance from '../../lib/axiosInstance';
import FriendCard from '../components/FriendCard';
import Spinner from '../components/Spinner';
import { useNavigate } from 'react-router-dom';
const FriendsList = ({ onOpenChat }) => {
	const navigate = useNavigate();
	const [friends, setFriends] = useState([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		const fetchFriends = async () => {
			setLoading(true);
			try {
				const res = await axiosInstance.get('/friends/list');
				setFriends(res.data); // expecting [{id, name, email}, ...]
				setLoading(false);
			} catch (err) {
				console.error('❌ Error fetching friends:', err);
			}
		};
		fetchFriends();
	}, []);

	if (loading) {
		return <Spinner />;
	}
	if (!friends.length) {
		return (
			<div className="flex flex-col items-center justify-center h-full py-20 text-center">
				<p className="text-zinc-600 text-sm">No friends yet</p>
				<p className="text-xs text-zinc-400 mt-1">
					Start connecting with people to begin chatting 🚀
				</p>
			</div>
		);
	}
	console.log('Friends', friends);
	return (
		<div className="w-full max-w-2xl mx-auto mt-8 bg-white shadow-xl rounded-2xl border border-zinc-100 overflow-hidden">
			{/* Header */}
			<div className="px-6 py-4 border-b bg-gradient-to-r from-blue-50 to-indigo-50">
				<h2 className="text-lg font-semibold text-zinc-700 tracking-wide">
					Friends
				</h2>
			</div>

			{/* List */}
			<div className="divide-y divide-zinc-100">
				{friends.map((friend) => (
					<FriendCard
						key={friend._id}
						friend={friend}
						onClick={() => onOpenChat(friend)}
					/>
				))}
			</div>
		</div>
	);
};

export default FriendsList;

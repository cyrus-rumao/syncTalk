import React, { useState } from 'react';
import { UserPlus } from 'lucide-react';
import axios from 'axios';
import { toast } from 'sonner';
import axiosInstance, { checkAuth } from '../../lib/axiosInstance';
const AddFriend = () => {
	const { user } = checkAuth();
	const [emailToAdd, setEmailToAdd] = useState('');
	console.log(user);
	const handleAdd = async (e) => {
		e.preventDefault();
		try {
			await axiosInstance.post('http://localhost:4050/api/friends/add', {
				emailToAdd: emailToAdd,
			});
			toast.success('Friend request sent!');
		} catch (error) {
			console.log(error);
			toast.error(
				error.response?.data?.message || 'Error sending friend request'
			);
		}
	};

	return (
		<div className="flex items-center justify-center w-screen min-h-full bg-gradient-to-br from-gray-100 via-gray-200 to-gray-300 px-4">
			<div className="w-full max-w-md backdrop-blur-xl bg-white/70 rounded-2xl shadow-xl border border-gray-200 p-8">
				<h1 className="text-2xl font-extrabold text-gray-900 mb-2">
					Add a Friend 👥
				</h1>
				<p className="text-gray-600 text-sm mb-6">
					Enter your friend’s <span className="font-semibold">username</span> or{' '}
					<span className="font-semibold">phone number</span> to send a request.
				</p>


				<form
					onSubmit={handleAdd}
					className="flex flex-col gap-4">
					<input
						type="email"
						placeholder="Enter email address"
						value={emailToAdd}
						onChange={(e) => setEmailToAdd(e.target.value)}
						className="w-full h-12 rounded-xl border border-gray-300 bg-white/80 shadow-sm text-sm font-medium text-gray-800 px-4 focus:outline-none focus:ring-2 focus:ring-gray-600 transition-all placeholder:text-gray-500"
					/>

					<button
						type="submit"
						className="w-full h-12 bg-gray-900 text-white text-lg font-semibold rounded-xl hover:opacity-90 transition-all shadow-lg flex items-center justify-center gap-2 active:scale-[0.98]">
						<UserPlus size={20} />
						Add Friend
					</button>
				</form>

				<div className="mt-6 text-sm text-gray-500 text-center">
					Your friend must accept the request before you’re connected.
				</div>
			</div>
		</div>
	);
};

export default AddFriend;

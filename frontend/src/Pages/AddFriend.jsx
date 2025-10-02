import React, { useState } from 'react';
import { UserPlus } from 'lucide-react';
import { handleError, handleSuccess } from '../../lib/utils';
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
			handleSuccess('Friend request sent!');
		} catch (error) {
			console.log(error);
			handleError(
				error.response?.data?.message || 'Error sending friend request'
			);
		}
	};

	return (
		<div className="flex items-center justify-center min-h-screen w-full bg-gradient-to-br from-gray-100 via-gray-200 to-gray-300 px-4">
			<div className="w-full max-w-md backdrop-blur-xl bg-white/80 rounded-2xl shadow-2xl border border-gray-300/60 p-8">
				{/* Header */}
				<h1 className="text-2xl font-bold text-gray-900 mb-2 text-center">
					Add a Friend 👥
				</h1>
				<p className="text-gray-600 text-sm mb-6 text-center leading-relaxed">
					Enter your friend’s{' '}
					<span className="font-semibold text-gray-800">username</span> or{' '}
					<span className="font-semibold text-gray-800">phone number</span> to
					send a request.
				</p>

				{/* Form */}
				<form
					onSubmit={handleAdd}
					className="flex flex-col gap-4">
					<input
						type="email"
						placeholder="Enter email address"
						value={emailToAdd}
						onChange={(e) => setEmailToAdd(e.target.value)}
						className="w-full h-12 rounded-xl border border-gray-300 bg-white/90 shadow-sm text-sm text-gray-800 px-4 
                   focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 
                   placeholder:text-gray-400 transition-all"
					/>

					<button
						type="submit"
						className="w-full h-12 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-xl 
                   shadow-md flex items-center justify-center gap-2 active:scale-[0.98] 
                   transition-all duration-150">
						<UserPlus size={18} />
						Add Friend
					</button>
				</form>

				{/* Footer note */}
				<div className="mt-6 text-xs text-gray-500 text-center">
					Your friend must accept the request before you’re connected.
				</div>
			</div>
		</div>
	);
};

export default AddFriend;

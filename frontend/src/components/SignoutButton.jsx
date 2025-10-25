import React from 'react';
// import axios from 'axios';
import { handleError, handleSuccess } from '../../lib/utils';
import { useAuth } from '../../lib/AuthContext.jsx';
import axiosInstance from '../../lib/axiosInstance.jsx'; // Adjust the import path as needed
import { LogOut } from 'lucide-react';
const SignoutButton = ({ open }) => {
	const { setUser } = useAuth();
	const handleSignout = async () => {
		try {
			await axiosInstance.post('/auth/logout', {
				// You can include any other necessary data for logout
			});
			setUser(null);
			handleSuccess('Logout successful! Redirecting to login page...');
			window.location.href = '/login'; // Redirect to login page
			console.log('logged out');
		} catch (err) {
			handleError(err);
			console.error('Logout failed:', err);
		}
	};
	return (
		<button onClick={() => handleSignout()}>
			<div className="px-4 pb-6">
				<div className="flex items-center gap-3 w-full p-3 rounded-lg text-gray-900  hover:scale-110 transition-transform">
					<LogOut size={20} />
					{open && <span className="text-gray-900">Logout</span>}
				</div>
			</div>
		</button>
	);
};

export default SignoutButton;

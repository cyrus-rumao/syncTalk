import React from 'react';
import { User } from 'lucide-react';
import { useAuth } from '../../lib/AuthContext.jsx';

const UserButton = () => {
	const { user } = useAuth();

	return (
		<div className="px-4 pb-2">
			<div className="flex items-center gap-3 w-full p-3 rounded-lg bg-gray-700/50">
				<User size={20} />
				<div>
					<div className="font-semibold">{user?.name || 'Guest'}</div>
					<div className="text-xs text-gray-300">
						{user?.email || 'No email'}
					</div>
				</div>
			</div>
		</div>
	);
};

export default UserButton;

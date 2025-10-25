import React from 'react';
import { User, Mail } from 'lucide-react';

const PendingRequests = ({ pendingRequests }) => {
	if (!pendingRequests || pendingRequests.length === 0) {
		return (
			<div className="flex items-center justify-center h-32 text-zinc-500 text-base">
				No outgoing friend requests
			</div>
		);
	}

	return (
		<div className="w-full max-w-xl bg-white rounded-lg shadow p-4 space-y-3">
			<h2 className="text-lg font-semibold text-zinc-800 border-b pb-1">
				Outgoing Friend Requests
			</h2>

			<div className="space-y-2">
				{pendingRequests.map((req) => (
					<div
						key={req.id}
						className="flex items-center justify-between p-2 bg-zinc-50 rounded shadow-sm hover:bg-zinc-100 transition text-sm">
						{/* User Info */}
						<div className="flex items-center space-x-2">
							<div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-white font-bold text-base">
								{req.name ? req.name.charAt(0).toUpperCase() : '?'}
							</div>
							<div>
								<p className="font-medium text-zinc-900 flex items-center gap-1">
									<User size={12} /> {req.name || 'Unknown User'}
								</p>
								<p className="text-xs text-zinc-600 flex items-center gap-1">
									<Mail size={12} /> {req.email}
								</p>
							</div>
						</div>

						{/* Status */}
						<span className="px-2 py-0.5 text-xs rounded-full bg-yellow-100 text-yellow-700 font-medium">
							Pending
						</span>
					</div>
				))}
			</div>
		</div>
	);
};

export default PendingRequests;

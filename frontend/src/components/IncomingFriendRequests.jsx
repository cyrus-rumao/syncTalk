import React from 'react';
import { Check, X } from 'lucide-react';

const IncomingFriendRequests = ({ incomingRequests, onAccept, onReject }) => {
	if (!incomingRequests || incomingRequests.length === 0) {
		return (
			<div className="w-full max-w-md mx-auto mt-6 p-4 bg-white shadow-md rounded-xl text-center text-zinc-500">
				No incoming friend requests
			</div>
		);
	}

	return (
		<div className="w-full max-w-md mx-auto mt-6 p-4 bg-white shadow-md rounded-xl">
			<h2 className="text-lg font-semibold mb-4">Incoming Friend Requests</h2>
			<ul className="space-y-3">
				{incomingRequests.map((req) => (
					<li
						key={req.id}
						className="flex items-center justify-between p-3 border rounded-lg bg-zinc-50 hover:bg-zinc-100 transition">
						<div>
							<p className="font-medium text-zinc-800">{req.name}</p>
							<p className="text-sm text-zinc-500">{req.email}</p>
						</div>
						<div className="flex gap-2">
							<button
								onClick={() => onAccept(req.id)}
								className="p-2 rounded-md bg-green-500 text-white hover:bg-green-600 transition">
								<Check className="h-4 w-4" />
							</button>
							<button
								onClick={() => onReject(req.id)}
								className="p-2 rounded-md bg-red-500 text-white hover:bg-red-600 transition">
								<X className="h-4 w-4" />
							</button>
						</div>
					</li>
				))}
			</ul>
		</div>
	);
};

export default IncomingFriendRequests;

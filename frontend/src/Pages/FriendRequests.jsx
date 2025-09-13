import axiosInstance from '../../lib/axiosInstance';
import { useEffect, useState } from 'react';
import PendingSentRequests from '../components/PendingSentRequests';
import IncomingFriendRequests from '../components/IncomingFriendRequests';

const FriendRequests = () => {
	const [pendingRequests, setPendingRequests] = useState([]);
	const [incomingRequests, setIncomingRequests] = useState([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		const fetchPendingRequests = async () => {
			try {
				const response = await axiosInstance.get('/friends/pending-requests');
				setPendingRequests(response.data); // expecting [{id, name, email}]
			} catch (err) {
				console.error('Error fetching pending requests:', err);
			} finally {
				setLoading(false);
			}
		};
		fetchPendingRequests();
	}, []);
	useEffect(() => {
		const fetchIncomingRequests = async () => {
			try {
				const response = await axiosInstance.get('/friends/incoming-requests');
				setIncomingRequests(response.data); // expecting [{id, name, email}]
				console.log('response:', response.data);
			} catch (err) {
				console.error('Error fetching incoming requests:', err);
			} finally {
				setLoading(false);
			}
		};
		fetchIncomingRequests();
	}, []);
	if (loading) {
		return (
			<div className="h-screen flex items-center justify-center bg-gray-100">
				<div className="animate-spin rounded-full h-10 w-10 border-t-4 border-indigo-600"></div>
			</div>
		);
	}

	const onAccept = async (requestId) => {
		try {
			await axiosInstance.post('/friends/accept', { requestId });
			window.location.reload();
			console.log('Friend request accepted:', requestId);
		} catch (err) {
			console.error('Error accepting friend request:', err);
		}
	};
	const onReject = async (requestId) => {
		try {
			await axiosInstance.post('/friends/reject', { requestId });
			window.location.reload();
			console.log(requestId);
		} catch (err) {
			console.error('Error rejecting friend request:', err);
		}
	};
	return (
		<div className="min-h-screen w-full bg-gray-100 py-8 px-4 flex flex-col items-center">
			<div className="w-full max-w-lg space-y-6">
				<h1 className="text-2xl font-bold text-gray-800 text-center mb-4">
					Friend Requests
				</h1>

				{/* Sent Requests */}
				<div className="bg-white shadow-sm rounded-lg p-4">
					<h2 className="text-lg font-semibold text-gray-700 mb-3 border-b pb-1">
						Sent Requests
					</h2>
					<PendingSentRequests pendingRequests={pendingRequests} />
				</div>

				{/* Incoming Requests */}
				<div className="bg-white shadow-sm rounded-lg p-4">
					<h2 className="text-lg font-semibold text-gray-700 mb-3 border-b pb-1">
						Incoming Requests
					</h2>
					<IncomingFriendRequests
						incomingRequests={incomingRequests}
						onAccept={onAccept}
						onReject={onReject}
					/>
				</div>
			</div>
		</div>
	);
};

export default FriendRequests;

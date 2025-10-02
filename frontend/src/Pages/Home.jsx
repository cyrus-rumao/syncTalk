import React from 'react';
import axios from 'axios';

import { useState } from 'react';
import { useEffect } from 'react';

const Home = () => {
	const [users, setUsers] = useState([]);

	const fetchusers = async () => {
		try {
			const response = await axios.get('http://localhost:4050/api/msg/users', {
				withCredentials: true,
			});
			setUsers(response.data);
		} catch (error) {
			console.error('Error fetching users:', error);
		}
	};
	useEffect(() => {
		fetchusers();
	}, []);

	return (
		<>
			<div
				className="w-full h-screen flex flex-row p-10 bg-[#dee7ed] rounded-2xl overflow-visible
      ">
				<div className="min-w-[70%] rounded-xl overflow-hidden scrollbar-hide flex flex-col">
					<div className="flex-1 overflow-y-auto text-black">
						This is Home Page idk what to do with this
					</div>
				</div>
			</div>
		</>
	);
};

export default Home;

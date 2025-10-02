// lib/SocketContext.jsx
import React, { createContext, useContext, useEffect, useState } from 'react';
import { io } from 'socket.io-client';

const SocketContext = createContext();

export const SocketProvider = ({ children }) => {
	const [socket, setSocket] = useState(null);

	useEffect(() => {
		// Create socket connection
		const s = io('http://localhost:4050', {
			transports: ['websocket'],
		});

		s.on('connect', () => {
			console.log('Socket connected!', s.id);
		});

		s.on('connect_error', (err) => {
			console.error('Socket connection error:', err);
		});

		// Debug any event
		s.onAny((event, ...args) => console.log('Socket event:', event, args));

		setSocket(s);

		// Cleanup on unmount
		return () => {
			s.disconnect();
			console.log('Socket disconnected');
		};
	}, []);

	return (
		<SocketContext.Provider value={socket}>{children}</SocketContext.Provider>
	);
};

export const useSocket = () => useContext(SocketContext);

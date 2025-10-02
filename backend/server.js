import express from 'express';
import dotenv from 'dotenv';
import http from 'http';
dotenv.config();
import connectDB from './config/db.js';
import cors from 'cors';
import authRoutes from './Routes/authRoute.js';
import cookieParser from 'cookie-parser';
import { Server } from 'socket.io';
import messageRoute from './Routes/messageRoute.js';
import friendRoutes from './Routes/friendRoutes.js';
import { saveMessage } from './Controllers/messageController.js';
// import { x } from 'joi';
// import { socket } from "socket.io";
const app = express();
app.use(express.json());
connectDB();
app.use(
	cors({
		origin: 'http://localhost:5173', // Adjust this to your frontend URL
		methods: ['GET', 'POST', 'PUT', 'DELETE'],
		credentials: true,
	})
);
app.use(cookieParser());
app.use('/api/auth', authRoutes);
app.use('/api/msg', messageRoute);
app.use('/api/friends', friendRoutes);

app.get('/', (req, res) => {
	res.send('Hello World!');
});
app.use((req, res) => {
	res.status(404).json({ message: 'Route not found' });
});

const server = http.createServer(app);
const io = new Server(server, {
	cors: {
		origin: 'http://localhost:5173', // Adjust this to your frontend URL
		methods: ['GET', 'POST'],
	},
});

io.on('connection', (socket) => {
	console.log('A user connected:', socket.id);

	// Store userId when user connects (you'll need to send this from frontend)
	socket.on('register', ({ userId }) => {
		socket.userId = userId;
		console.log(`User ${userId} registered with socket ${socket.id}`);
	});

	socket.on('joinRoom', ({ friendId, userId }) => {
		// Leave all previous rooms except the socket.id room
		socket.rooms.forEach((room) => {
			if (room !== socket.id) {
				socket.leave(room);
				console.log(`Socket ${socket.id} left room ${room}`);
			}
		});

		// Create a consistent room ID by sorting user IDs
		const roomId = [userId, friendId].sort().join('-');
		socket.join(roomId);
		console.log(`Socket ${socket.id} joined room ${roomId}`);
		console.log('Current rooms:', Array.from(socket.rooms));
	});

	socket.on('sendMessage', async ({ friendId, senderId, message }) => {
		try {
			const msg = await saveMessage(friendId, senderId, message);
			console.log('Message saved:', msg);

			// Create the same consistent room ID
			const roomId = [senderId, friendId].sort().join('-');
			console.log(`Emitting to room: ${roomId}`);

			// Emit to the conversation room (both users will receive if they're in the room)
			io.to(roomId).emit('receiveMessage', msg);
		} catch (error) {
			console.log('Error sending message:', error);
		}
	});

	socket.on('disconnect', () => {
		console.log('user disconnected', socket.id);
	});
});

server.listen(process.env.PORT || 3000, () => {
	console.log(`Server is running on port ${process.env.PORT || 3000}`);
});

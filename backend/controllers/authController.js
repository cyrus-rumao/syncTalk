import User from '../Models/UserModel.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { redis } from '../config/redis.js';

const generateTokens = (userId) => {
	const accessToken = jwt.sign({ userId }, process.env.ACCESS_TOKEN_SECRET, {
		expiresIn: '15m',
	});
	const refreshToken = jwt.sign({ userId }, process.env.REFRESH_TOKEN_SECRET, {
		expiresIn: '7d',
	});
	return { accessToken, refreshToken };
};

const storeRefreshToken = async (refreshToken, userId, email) => {
	const value = JSON.stringify({ token: refreshToken, email });
	try {
		await redis.setex(`refresh_token:${userId}`, 7 * 24 * 60 * 60, value);
	} catch (err) {
		console.log('Redis error:', err);
	}
};
const setCookies = (res, accessToken, refreshToken) => {
	res.cookie('accessToken', accessToken, {
		httpOnly: true,
		secure: process.env.NODE_ENV === 'production',
		sameSite: 'lax',
		maxAge: 15 * 60 * 1000,
	});
	res.cookie('refreshToken', refreshToken, {
		httpOnly: true,
		secure: process.env.NODE_ENV === 'production',
		sameSite: 'lax',
		maxAge: 7 * 24 * 60 * 60 * 1000,
	});
};

export const signup = async (req, res) => {
	const { name, email, phone, password } = req.body;
	try {
		const existingPhone = await User.findOne({ phone_number: phone });
		const existingEmail = await User.findOne({ email });

		if (existingPhone || existingEmail) {
			return res.status(400).json({
				message: existingPhone
					? 'Phone number already in use'
					: 'Email already taken',
				success: false,
			});
		}

		const hashedPassword = await bcrypt.hash(password, 10);
		const newUser = await User.create({
			name,
			email,
			phone_number: phone,
			password: hashedPassword,
		});

		// const { accessToken, refreshToken } = generateTokens(newUser._id);
		// await storeRefreshToken(refreshToken, newUser._id);
		// setCookies(res, accessToken, refreshToken);

		return res.status(201).json({
			_id: newUser._id,
			name: newUser.name,
			email: newUser.email,
			phone_number: newUser.phone_number,
			message: 'Signup successful',
			success: true,
		});
	} catch (error) {
		console.log('Error in Auth Controller', error);
		return res.status(500).json({ message: 'Internal server error' });
	}
};

export const login = async (req, res) => {
	const { email, password } = req.body;
	try {
		const existinguser = await User.findOne({ email });
		if (
			!existinguser ||
			!(await bcrypt.compare(password, existinguser.password))
		) {
			return res.status(400).json({ message: 'User Not Found' });
		}
		// console.log('Esisting USer: ', existinguser);
		const { accessToken, refreshToken } = generateTokens(existinguser._id);

		await storeRefreshToken(refreshToken, existinguser._id, email);
		setCookies(res, accessToken, refreshToken);

		return res.status(200).json({
			message: 'Login successful',
			success: true,
		});
	} catch (error) {
		console.error('Error in login Controller:', error);
		return res.status(500).json({ message: 'Internal server error' });
	}
};

export const logout = async (req, res) => {
	try {
		const refreshToken = req.cookies.refreshToken;
		if (refreshToken) {
			const decoded = jwt.verify(
				refreshToken,
				process.env.REFRESH_TOKEN_SECRET
			);
			await redis.del(`refresh_token:${decoded.userId}`);
			res.clearCookie('accessToken');
			res.clearCookie('refreshToken');
			res.status(200).json({ message: 'Logout successful', success: true });
		} else {
			res.status(400).json({ message: 'No Refresh Token Found' });
		}
	} catch (error) {
		res.status(500).json({ message: 'Error in Logging out' });
	}
};

export const refreshToken = async (req, res) => {
	try {
		const refreshToken = req.cookies.refreshToken;
		if (!refreshToken) {
			return res.status(400).json({ message: 'No Refresh Token Found' });
		}

		const decoded = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET);
		const storedToken = await redis.get(`refresh_token:${decoded.userId}`);
		if (storedToken !== refreshToken) {
			return res.status(401).json({ message: 'Unauthorized' });
		}

		const accessToken = jwt.sign(
			{ userId: decoded.userId },
			process.env.ACCESS_TOKEN_SECRET,
			{ expiresIn: '15m' }
		);

		res.cookie('accessToken', accessToken, {
			httpOnly: true,
			secure: process.env.NODE_ENV === 'production',
			sameSite: 'strict',
			maxAge: 15 * 60 * 1000,
		});
		return res
			.status(200)
			.json({ accessToken, message: 'Token Refreshed Successfully' });
	} catch (error) {
		console.log('Error in Refreshing Token', error);
		return res.status(500).json({ message: 'Error in Refreshing Token' });
	}
};

export const getProfile = async (req, res) => {
	try {
		res.json(req.user);
	} catch (error) {
		res.status(500).json({ message: 'Internal Server Error' });
	}
};

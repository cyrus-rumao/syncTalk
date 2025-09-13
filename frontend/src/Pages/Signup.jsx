import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { EyeClosed, Eye } from 'lucide-react';
import { handleError, handleSuccess } from '../../lib/utils';

const Signup = () => {
	const [phone, setPhone] = useState('');
	const [password, setPassword] = useState('');
	const [error, setError] = useState('');
	const [name, setName] = useState('');
	const [email, setEmail] = useState('');
	const [showPassword, setShowPassword] = useState(false);
	const navigate = useNavigate();

	const handleTogglePassword = () => {
		setShowPassword(!showPassword);
	};
	const handleSubmit = async (e) => {
		e.preventDefault();

		console.log(name, email, phone, password);
		setError('');
		if (name.length < 3) {
			handleError('Name must be at least 3 characters');
			return;
		}
		if (email.length < 3) {
			handleError('Email must be at least 3 characters');
			return;
		}
		if (!name || !phone || !password || !email) {
			handleError('All fields are required');
			return;
		}
		if (phone.length !== 10) {
			handleError('Phone number must be 10 digits');
			return;
		}
		if (password.length < 8) {
			handleError('Password must be at least 8 characters');
			return;
		}
		try {
			const response = await axios.post(
				'http://localhost:4050/api/auth/signup',
				{
					name,
					email,
					phone,
					password,
				},
				{
					headers: { 'Content-Type': 'application/json' },
					withCredentials: true,
				}
			);
			if (response.status === 201) {
				handleSuccess('Signup successful! Redirecting to login...');
				navigate('/login');
			}
		} catch (err) {
			console.error(err);
			handleError(err.response?.data?.message || 'An error occurred');
		}
	};

	return (
		<div className="flex items-center justify-center min-h-screen bg-transparent px-4">
			<div className="min-w-md w-full backdrop-blur-xl bg-white/70 rounded-2xl shadow-xl border border-gray-200">
				<form
					onSubmit={handleSubmit}
					className="p-8 flex flex-col items-start justify-center gap-6">
					<div className="text-gray-900 font-extrabold text-3xl">
						Welcome ✨
						<br />
						<span className="text-gray-600 font-medium text-base">
							Signup to create an account
						</span>
					</div>
					<input
						type="text"
						name="name"
						placeholder="Full Name"
						required
						className="w-full h-12 rounded-xl border border-gray-300 bg-white/80 shadow-sm text-sm font-medium text-gray-800 px-4 focus:outline-none focus:ring-2 focus:ring-gray-600 transition-all placeholder:text-gray-500"
						value={name}
						onChange={(e) => setName(e.target.value)}
					/>
					<input
						type="text"
						name="username"
						placeholder="Username"
						required
						className="w-full h-12 rounded-xl border border-gray-300 bg-white/80 shadow-sm text-sm font-medium text-gray-800 px-4 focus:outline-none focus:ring-2 focus:ring-gray-600 transition-all placeholder:text-gray-500"
						value={email}
						onChange={(e) => setEmail(e.target.value)}
					/>
					<input
						type="tel"
						inputMode="numeric"
						maxLength={10}
						placeholder="Phone Number"
						value={phone}
						onChange={(e) => {
							const val = e.target.value;
							if (/^\d*$/.test(val)) setPhone(val);
						}}
						className="w-full h-12 rounded-xl border border-gray-300 bg-white/80 shadow-sm text-sm font-medium text-gray-800 px-4 focus:outline-none focus:ring-2 focus:ring-gray-600 transition-all placeholder:text-gray-500"
					/>
					<div className="relative w-full">
						<input
							type={showPassword ? 'text' : 'password'}
							name="password"
							placeholder="Password"
							required
							className="w-full h-12 rounded-xl border border-gray-300 bg-white/80 shadow-sm text-sm font-medium text-gray-800 px-4 focus:outline-none focus:ring-2 focus:ring-gray-600 transition-all placeholder:text-gray-500"
							value={password}
							onChange={(e) => setPassword(e.target.value)}
						/>
						<button
							tabIndex={-1}
							type="button"
							onClick={handleTogglePassword}
							className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 transition">
							{showPassword ? <Eye size={20} /> : <EyeClosed size={20} />}
						</button>
					</div>

					{error && (
						<div className="text-red-600 text-center w-full font-medium">
							{error}
						</div>
					)}

					<button
						type="submit"
						className="mt-4 w-full h-12 bg-gray-900 text-white text-lg font-semibold rounded-xl hover:opacity-90 transition-all shadow-lg active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed">
						Signup!
					</button>

					<div className="text-center w-full mt-4 text-sm text-gray-600">
						Already a member?{' '}
						<a
							href="/login"
							className="text-gray-900 font-semibold hover:underline">
							Login now
						</a>
					</div>
				</form>
			</div>
		</div>
	);
};

export default Signup;

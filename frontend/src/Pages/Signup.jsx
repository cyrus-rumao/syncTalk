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
		<div className="flex items-center justify-center min-h-screen w-full bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 px-4">
			{/* Subtle background orbs */}
			<div className="absolute inset-0 overflow-hidden pointer-events-none">
				<div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-200/20 rounded-full blur-3xl"></div>
				<div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-300/20 rounded-full blur-3xl"></div>
			</div>

			<div className="max-w-md w-full relative">
				{/* Clean white glossy card */}
				<div className="bg-white/95 backdrop-blur-xl border border-gray-200/50 rounded-3xl shadow-2xl relative overflow-hidden">
					{/* Top shine effect */}
					<div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white/80 to-transparent pointer-events-none"></div>

					{/* Subtle inner highlight */}
					<div className="absolute inset-0 rounded-3xl shadow-[inset_0_1px_2px_rgba(255,255,255,0.8)] pointer-events-none"></div>

					<div className="p-10 flex flex-col items-start justify-center gap-6 relative z-10">
						<div className="text-gray-900 font-extrabold text-3xl">
							Welcome ✨
							<br />
							<span className="text-gray-600 font-medium text-base">
								Signup to create an account
							</span>
						</div>

						<div className="w-full relative">
							<input
								type="text"
								name="name"
								placeholder="Full Name"
								required
								className="w-full h-12 rounded-xl border-2 border-gray-200 bg-white text-gray-900 placeholder-gray-400 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all shadow-sm hover:border-gray-300"
								value={name}
								onChange={(e) => setName(e.target.value)}
							/>
						</div>

						<div className="w-full relative">
							<input
								type="text"
								name="email"
								placeholder="Email"
								required
								className="w-full h-12 rounded-xl border-2 border-gray-200 bg-white text-gray-900 placeholder-gray-400 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all shadow-sm hover:border-gray-300"
								value={email}
								onChange={(e) => setEmail(e.target.value)}
							/>
						</div>

						<div className="w-full relative">
							<input
								type="tel"
								inputMode="numeric"
								maxLength={10}
								placeholder="Phone Number"
								required
								className="w-full h-12 rounded-xl border-2 border-gray-200 bg-white text-gray-900 placeholder-gray-400 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all shadow-sm hover:border-gray-300"
								value={phone}
								onChange={(e) => {
									const val = e.target.value;
									if (/^\d*$/.test(val)) setPhone(val);
								}}
							/>
						</div>

						<div className="relative w-full">
							<div className="relative">
								<input
									type={showPassword ? 'text' : 'password'}
									name="password"
									placeholder="Password"
									required
									className="w-full h-12 rounded-xl border-2 border-gray-200 bg-white text-gray-900 placeholder-gray-400 px-4 pr-12 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all shadow-sm hover:border-gray-300"
									value={password}
									onChange={(e) => setPassword(e.target.value)}
								/>
								<button
									tabIndex={-1}
									type="button"
									onClick={handleTogglePassword}
									className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-blue-600 transition z-10 p-1 hover:bg-blue-50 rounded-lg">
									{showPassword ? <Eye size={20} /> : <EyeClosed size={20} />}
								</button>
							</div>
						</div>

						{error && (
							<div className="text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-2 text-center w-full font-medium">
								{error}
							</div>
						)}

						<button
							onClick={handleSubmit}
							className="mt-4 w-full h-12 bg-gradient-to-br from-blue-600 to-blue-700 text-white text-lg font-semibold rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg shadow-blue-500/30 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden group">
							<span className="relative z-10">Signup!</span>
							{/* Button shine effect */}
							<div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
						</button>

						<div className="text-center w-full mt-4 text-sm text-gray-600">
							Already a member?{' '}
							<a
								href="/login"
								// onClick={(e) => e.preventDefault()}
								className="text-blue-600 font-semibold hover:text-blue-700 hover:underline">
								Login now
							</a>
						</div>
					</div>
				</div>

				{/* Bottom shadow for depth */}
				<div className="absolute -bottom-6 left-8 right-8 h-6 bg-gray-900/10 blur-xl rounded-full pointer-events-none"></div>
			</div>
		</div>
	);
};

export default Signup;

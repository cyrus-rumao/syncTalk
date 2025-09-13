import { useState } from 'react';
import axios from 'axios';
import { handleSuccess } from '../../lib/utils';
import { EyeClosed, Eye } from 'lucide-react';
import { useAuth } from '../../lib/AuthContext.jsx';
const Login = () => {
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [error, setError] = useState('');
	const [showPassword, setShowPassword] = useState(false);
	const { setUser } = useAuth();

	const handleTogglePassword = () => {
		setShowPassword(!showPassword);
	};
	const handleLogin = async (e) => {
		e.preventDefault();
		setError('');
		try {
			const response = await axios.post(
				'http://localhost:4050/api/auth/login',
				{
					email,
					password,
				},
				{
					headers: { 'Content-Type': 'application/json' },
					withCredentials: true,
				}
			);
			if (response.status === 200) {
				handleSuccess('Login successful! Redirecting...');
				setUser(response.data.user);
				window.location.href = '/';
			}
		} catch (err) {
			console.error(err);
			setError(err.response?.data?.message || 'An error occurred');
		}
	};

	return (
		<div className="flex items-center justify-center min-h-screen w-full  bg-gradient-to-br from-gray-100 via-gray-200 to-gray-300 px-4">
			<div className="max-w-md w-full backdrop-blur-xl bg-white/70 rounded-2xl shadow-xl border border-gray-200">
				<form
					onSubmit={handleLogin}
					className="p-8 flex flex-col items-start justify-center gap-6">
					<div className="text-gray-900 font-extrabold text-3xl">
						Welcome Back 👋
						<br />
						<span className="text-gray-600 font-medium text-base">
							Log in to your account
						</span>
					</div>

					<input
						type="text"
						name="username"
						placeholder="Username"
						required
						className="w-full h-12 rounded-xl border border-gray-300 bg-white/80 shadow-sm text-sm font-medium text-gray-800 px-4 focus:outline-none focus:ring-2 focus:ring-gray-600 transition-all placeholder:text-gray-500"
						value={email}
						onChange={(e) => setEmail(e.target.value)}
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

					<div className="text-right w-full">
						<a
							href="#"
							className="text-gray-500 hover:text-gray-800 text-sm font-medium transition">
							Forgot password?
						</a>
					</div>

					{error && (
						<div className="text-red-600 text-center w-full font-medium">
							{error}
						</div>
					)}

					<button
						type="submit"
						className="mt-4 w-full h-12 bg-gray-900 text-white text-lg font-semibold rounded-xl hover:opacity-90 transition-all shadow-lg active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed">
						Login
					</button>

					<div className="flex items-center w-full gap-3 my-4">
						<div className="flex-grow h-px bg-gray-300"></div>
						<span className="text-sm text-gray-500">or</span>
						<div className="flex-grow h-px bg-gray-300"></div>
					</div>

					<div className="text-center w-full text-sm text-gray-600">
						Not a member?{' '}
						<a
							href="/signup"
							className="text-gray-900 font-semibold hover:underline">
							Signup now
						</a>
					</div>
				</form>
			</div>
		</div>
	);
};

export default Login;

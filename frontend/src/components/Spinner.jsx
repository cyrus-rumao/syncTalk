import React from 'react';

const Spinner = () => {
	return (
		<div className="flex items-center justify-center min-h-screen w-screen bg-gray-900">
			<div className="relative w-16 h-16">
				<div className="absolute inset-0 border-4 border-t-transparent border-purple-500 rounded-full animate-spin"></div>
				<div className="absolute inset-2 border-4 border-t-transparent border-pink-400 rounded-full animate-spin-slow"></div>
			</div>
		</div>
	);
};

export default Spinner;

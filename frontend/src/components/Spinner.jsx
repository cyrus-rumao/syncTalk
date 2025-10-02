import React from 'react';

const Spinner = () => {
	return (
		<div className="flex items-center justify-center min-h-screen bg-gray-50">
			<div className="relative w-14 h-14">
				{/* Outer ring */}
				<div className="absolute inset-0 border-4 border-transparent border-t-blue-500 border-r-indigo-400 rounded-full animate-spin"></div>

				{/* Inner ring */}
				<div className="absolute inset-2 border-4 border-transparent border-t-indigo-300 border-r-blue-300 rounded-full animate-[spin_3s_linear_infinite]"></div>

				{/* Center pulse dot */}
				<div className="absolute inset-[40%] bg-blue-500 rounded-full animate-ping"></div>
			</div>
		</div>
	);
};

export default Spinner;


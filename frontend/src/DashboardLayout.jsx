// DashboardLayout.jsx
import Sidebar from './components/Sidebar.jsx';
import { Outlet } from 'react-router-dom';

const DashboardLayout = () => {
	return (
		<div className="flex h-screen">
			<Sidebar />
			<div className="flex-1 overflow-y-auto bg-gray-900 text-white">
				<Outlet />
			</div>
		</div>
	);
};

export default DashboardLayout;

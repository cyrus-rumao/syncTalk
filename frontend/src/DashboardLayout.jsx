// DashboardLayout.jsx
import Sidebar from './components/Sidebar.jsx';
import { Outlet } from 'react-router-dom';

const DashboardLayout = () => {
	return (
		<div className="flex h-screen ">
			<Sidebar />
			<div className="flex-1 overflow-y-auto w-screen bg-zinc-200 text-white">
				<Outlet />
			</div>
		</div>
	);
};

export default DashboardLayout;

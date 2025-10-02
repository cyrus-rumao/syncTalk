// AllRoutes.jsx
import Home from './Pages/Home';
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './Pages/Login.jsx';
import Signup from './Pages/Signup';
import { useAuth } from '../lib/AuthContext.jsx';
import AddFriend from './Pages/AddFriend.jsx';
import FriendRequests from './Pages/FriendRequests.jsx';
import Friends from './Pages/Friends.jsx';
import Spinner from './components/Spinner.jsx';
import DashboardLayout from './DashboardLayout.jsx';
import ChatPage from './Pages/ChatPage.jsx';
const AllRoutes = () => {
	const { user, authChecked } = useAuth();
	const signedIn = !!user;

	if (!authChecked) {
		return <Spinner />;
	}

	return (
		<Routes>
			<Route
				path="/"
				element={signedIn ? <DashboardLayout /> : <Navigate to="/login" />}>
				<Route
					path="/"
					element={<Home />}
				/>
				<Route
					path="add-friend"
					element={<AddFriend />}
				/>
				<Route
					path="requests"
					element={<FriendRequests />}
				/>
				<Route
					path="friends"
					element={<Friends />}
				/>
				<Route
					path="/chat/:friendId"
					element={<ChatPage />}
				/>
			</Route>

			<Route
				path="/signup"
				element={signedIn ? <Navigate to="/" /> : <Signup />}
			/>
			<Route
				path="/login"
				element={signedIn ? <Navigate to="/" /> : <Login />}
			/>
			<Route
				path="*"
				element={<Navigate to="/login" />}
			/>
		</Routes>
	);
};

export default AllRoutes;

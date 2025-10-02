// import { StrictMode } from "react";
import { createRoot } from 'react-dom/client';
import './index.css';
import { BrowserRouter as Router } from 'react-router-dom';
import App from './App.jsx';
// import { useAuth } from '../lib/AuthContext.jsx';
// const { user } = useAuth();
import { SocketProvider } from '../lib/SocketContext.jsx';
import { AuthProvider } from '../lib/AuthContext.jsx';
createRoot(document.getElementById('root')).render(
	<AuthProvider>
		<Router>
			<SocketProvider>
				<App />
			</SocketProvider>
		</Router>
	</AuthProvider>
);

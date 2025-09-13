import Routes from './Routes';
import { Toaster } from 'sonner';
const App = () => {
	return (
		<>
			<Routes />
			<Toaster richColors />
		</>
	);
};

export default App;

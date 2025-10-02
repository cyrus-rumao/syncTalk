import Routes from './Routes';
import { Toaster } from 'sonner';
const App = () => {
	return (
		<>
			{/* <div className='flex flex-col h-screen'> */}
				<Routes />
				<Toaster richColors />
			{/* </div> */}
		</>
	);
};

export default App;

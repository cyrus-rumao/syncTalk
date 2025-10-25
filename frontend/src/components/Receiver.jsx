import { motion, AnimatePresence } from 'framer-motion';
const ReceiverMessage = ({ message, time }) => (
	<motion.div
		initial={{ opacity: 0, x: -100 }}
		animate={{ opacity: 1, x: 0 }}
		transition={{ type: 'spring', stiffness: 100, damping: 15 }}
		className="flex justify-start mb-4">
		<div className="max-w-xs lg:max-w-md">
			<div className="bg-zinc-200 text-zinc-800 rounded-lg rounded-tl-none px-4 py-2 shadow">
				<p className="text-sm">{message}</p>
			</div>
			<p className="text-xs text-zinc-500 mt-1">{time}</p>
		</div>
	</motion.div>
);
export default ReceiverMessage;

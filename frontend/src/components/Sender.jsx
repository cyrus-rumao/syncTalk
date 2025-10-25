import { motion, AnimatePresence } from 'framer-motion';

const SenderMessage = ({ message, time }) => (
	<motion.div
		initial={{ opacity: 0, x: 100 }}
		animate={{ opacity: 1, x: 0 }}
		transition={{ type: 'spring', stiffness: 100, damping: 15 }}
		className="flex justify-end mb-4">
		<div className="max-w-xs lg:max-w-md">
			<div className="bg-blue-500 text-white rounded-lg rounded-tr-none px-4 py-2 shadow">
				<p className="text-sm">{message}</p>
			</div>
			<p className="text-xs text-zinc-500 mt-1 text-right">{time}</p>
		</div>
	</motion.div>
);
export default SenderMessage;

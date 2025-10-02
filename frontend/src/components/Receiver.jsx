const ReceiverMessage = ({ message, time }) => (
	<div className="flex justify-start mb-4">
		<div className="max-w-xs lg:max-w-md">
			<div className="bg-gray-200 text-gray-800 rounded-lg rounded-tl-none px-4 py-2 shadow">
				<p className="text-sm">{message}</p>
			</div>
			<p className="text-xs text-gray-500 mt-1">{time}</p>
		</div>
	</div>
);
export default ReceiverMessage;

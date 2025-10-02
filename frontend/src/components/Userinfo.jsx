const UserInfo = ({ name, email, avatar }) => (
	<div className="bg-white border-b border-gray-200 p-4 flex items-center gap-3">
		<div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-lg">
			{avatar || name.charAt(0).toUpperCase()}
		</div>
		<div>
			<h2 className="font-semibold text-gray-800">{name}</h2>
			<p className="text-sm text-gray-500">{email}</p>
		</div>
	</div>
);
export default UserInfo;

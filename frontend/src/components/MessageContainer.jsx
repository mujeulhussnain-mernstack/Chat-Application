import SendInput from "./SendInput";
import Messages from "./Messages";
import { useSelector } from "react-redux";
const MessageContainer = () => {
  const {authUser, onlineUsers} = useSelector(store => store.user)
  const userState = useSelector((store) => store.user);
  const selectedUser = userState?.selectedUser || userState?.setlectedUser;
  const isOnline = onlineUsers?.includes(selectedUser?._id);
  if (!selectedUser) {
    return (
      <div className="relative border border-purple-100 rounded-lg flex-1 flex items-center justify-center bg-white">
  <div className="text-center p-8">
    <h2 className="text-2xl font-bold font-poppins text-gray-800 mb-4">
      Hi, <span className="text-purple-600">{authUser?.fullName}</span>
      <div className="w-16 h-1 bg-purple-200 mx-auto my-3 rounded-full"></div>
      Let's start a conversation!
    </h2>
    <p className="text-gray-600">
      Select a user from the sidebar to begin messaging
    </p>
  </div>
</div>
    );
  }

  return (
    <div className="relative border border-purple-700 rounded-lg flex-1 flex flex-col">
      <div className="w-full flex gap-1 items-center p-3 transition-all duration-200 bg-purple-200 cursor-pointer rounded-t-lg">
        <div className="relative">
          <img
            className="w-12 h-12 rounded-full object-cover border-2 border-purple-700"
            src={selectedUser?.profilePhoto}
            alt={selectedUser?.fullName}
          />
          {isOnline && <span className="absolute bottom-0 right-0 border-2 border-white w-3.5 h-3.5 bg-green-700 rounded-full"></span>}
        </div>
        <div>
          <h2 className="text-lg font-bold font-poppins text-purple-800 ml-3">
          {selectedUser?.fullName}
        </h2>
        <h2 className="text-sm font-poppins text-medium ml-3 text-pink-500">{selectedUser?.username}</h2>
        </div>
      </div>
      <div className="flex-1 overflow-hidden">
        <Messages />
      </div>
      <SendInput />
    </div>
  );
};

export default MessageContainer;

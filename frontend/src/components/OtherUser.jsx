import { useDispatch, useSelector } from "react-redux";
import { setSelectedUser } from "../store/user.slice";
const OtherUser = ({ user }) => {
  const { setlectedUser, onlineUsers } = useSelector((store) => store.user);
  const isOnline = onlineUsers?.includes(user._id);
  const dispath = useDispatch();
  const selectedUserHandler = (user) => {
    dispath(setSelectedUser(user));
  };
  return (
    <div
      onClick={() => selectedUserHandler(user)}
      className={`${
        setlectedUser?._id === user?._id ? "bg-purple-200" : ""
      } relative w-full flex gap-1 items-center p-2 transition-all duration-200 hover:bg-purple-200 cursor-pointer my-1 rounded-lg`}
    >
      <img className="w-12 rounded-full border-2 border-purple-700" src={user?.profilePhoto} alt="" />
      {isOnline && (
        <span className="absolute top-2.5 left-10 border-2 border-white w-3.5 h-3.5 bg-green-700 rounded-full"></span>
      )}
      <div>
        <h2 className="text-lg font-bold font-poppins text-pink-400">
          {user?.fullName}
        </h2>
        {isOnline ? (
          <h2 className="text-sm -mt-1 font-medium text-green-700">Online</h2>
        ) : (
          <h2 className="text-sm -mt-1 font-medium text-gray-500">Offline</h2>
        )}
      </div>
    </div>
  );
};

export default OtherUser;

import { FiSearch } from "react-icons/fi";
import OtherUsers from "./OtherUsers";
import { IoIosLogOut } from "react-icons/io";
import toast from "react-hot-toast"
import {useNavigate} from "react-router-dom"
import axios from "axios";
import {useDispatch} from "react-redux"
import { setAuthUser, setSearchedUser, setSelectedUser } from "../store/user.slice";
import { useRef} from "react";
const Sidebar = () => {
  const searchedUserName = useRef()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const logoutHandler = async () => {
    try {
      axios.defaults.withCredentials = true;
      const res = await axios.get("https://real-time-chat-application-0bdh.onrender.com/api/v1/user/logout")
      if (res.data.success) {
        toast.success(res.data.message)
        navigate("/login")
        dispatch(setSelectedUser(null))
        dispatch(setAuthUser(null))
      }
    } catch (error) {
      console.log(error)
    }
  }
  const searchUserHandler = (e) => {
    e.preventDefault();
    if(searchedUserName.current.value){
      dispatch(setSearchedUser(searchedUserName.current.value.trim()))
      searchedUserName.current.value = ''
    }
  }
  return (
    <div className="border border-purple-700 rounded-sm p-1">
      <div className="">
        <form onSubmit={searchUserHandler}>
          <div className="flex gap-1">
            <input
              type="text"
              className="border border-purple-400 rounded-sm h-9 focus:outline-none text-sm font-poppins font-bold pl-0.5 text-purple-400"
              placeholder="name or username"
              ref={searchedUserName}
            />
            <button type="sumbit" className="border border-purple-400 rounded-sm w-10 flex-1 inline-flex justify-center items-center cursor-pointer text-purple-400">
              <FiSearch />
            </button>
          </div>
        </form>
        <div>
          <OtherUsers />
          <div>
            <button onClick={logoutHandler} className="p-1 border border-purple-700 rounded-lg w-24 inline-flex justify-center items-center gap-2 text-purple-700 font-bold font-poppins cursor-pointer mt-1">Logout <IoIosLogOut/></button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;

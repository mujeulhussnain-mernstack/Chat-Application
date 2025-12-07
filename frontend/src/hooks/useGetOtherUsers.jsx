import { useEffect } from "react";
import axios from "axios";
import {useDispatch} from "react-redux"
import { setOhterUsers } from "../store/user.slice";
const useGetOtherUsers = () => {
    const dispatch = useDispatch()
  useEffect(() => {
    const fetchOtherUsers = async () => {
      try {
        axios.defaults.withCredentials = true;
        const res = await axios.get("https://real-time-chat-application-0bdh.onrender.com/api/v1/user/");
        dispatch(setOhterUsers(res.data))
      } catch (error) {
        console.log(error);
      }
    };
    fetchOtherUsers();
  }, []);
};

export default useGetOtherUsers;

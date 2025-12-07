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
        const res = await axios.get("http://localhost:2020/api/v1/user/");
        dispatch(setOhterUsers(res.data))
      } catch (error) {
        console.log(error);
      }
    };
    fetchOtherUsers();
  }, []);
};

export default useGetOtherUsers;

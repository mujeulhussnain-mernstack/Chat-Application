import axios from "axios";
import { useEffect } from "react";
import {useSelector} from "react-redux"
import { useDispatch } from "react-redux";
import { setMessages } from "../store/message.slice";
const useGetMessages = () => {
    const {setlectedUser} = useSelector(store => store.user);
    const dispatch = useDispatch();
  useEffect(() => {
    const fetchMessages = async () => {
      try {
        axios.defaults.withCredentials = true;
        const res = await axios.get(
          `https://real-time-chat-application-0bdh.onrender.com/api/v1/message/${setlectedUser?._id}`
        );
        dispatch(setMessages(res.data))
      } catch (error) {
        console.log(error);
      }
    };
    fetchMessages();
  }, [setlectedUser?._id, setMessages]);
};

export default useGetMessages;

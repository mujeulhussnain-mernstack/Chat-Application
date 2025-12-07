import { useRef } from "react";
import { IoMdSend } from "react-icons/io";
import axios from "axios";
import { useSelector, useDispatch } from "react-redux";
import { setMessages } from "../store/message.slice";
const SendInput = () => {
  const message = useRef();
  const dispatch = useDispatch()
  const {setlectedUser} = useSelector(store => store.user)
  const {messages} = useSelector(store => store.message)
  const onSubmitHandler = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        `https://real-time-chat-application-0bdh.onrender.com/api/v1/message/send/${setlectedUser?._id}`,
        { message: message.current.value },
        {
          headers: {
            "Content-Type": "application/json",
          },
          withCredentials: true,
        }
      );
      dispatch(setMessages([...messages, res?.data?.newMessage]))
      message.current.value = ""
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div className="absolute w-[99.5%] bottom-1 left-0.5 border border-purple-700 rounded-lg">
      <form
        onSubmit={onSubmitHandler}
        className=" flex justify-center items-center"
      >
        <input
          type="text"
          className="flex-1 h-10 focus:outline-none pl-2 text-sm font-bold text-purple-600"
          ref={message}
        />
        <button
          type="submit"
          className="w-12 border-l broder-purple-700 h-10 flex justify-center items-center text-purple-600 cursor-pointer"
        >
          <IoMdSend size={24} />
        </button>
      </form>
    </div>
  );
};

export default SendInput;

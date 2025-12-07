import { useEffect } from "react"
import {useSelector, useDispatch} from "react-redux"
import { setMessages } from "../store/message.slice";
const useGetRealTimeMessages = () => {
    const {socket} = useSelector(store => store.socket)
    const {messages} = useSelector(store => store.message)
    const dispatch = useDispatch();
  useEffect(() => {
    socket?.on("newMessage", (newMessage) => {
        dispatch(setMessages([...messages, newMessage]))
    })
  }, [socket, messages, setMessages])
}

export default useGetRealTimeMessages

import { useEffect } from "react"
import { useNavigate } from "react-router-dom"
import {useSelector} from "react-redux"
import Sidebar from "./Sidebar"
import MessageContainer from "./MessageContainer"
import useGetOtherUsers from "../hooks/useGetOtherUsers"
const Home = () => {
  useGetOtherUsers();
  const navigate = useNavigate()
  const user = useSelector(store => store.user.authUser)
  useEffect(() => {
    if (!user) {
      navigate("/login")
    }
  },[])
  return (
    <div className="h-screen w-screen flex lg:justify-center items-center">
      <div className="w-2/3 bg-white p-1 border border-purple-700 rounded-lg flex gap-1">
        <Sidebar/>
        <MessageContainer/>
      </div>
    </div>
  )
}

export default Home

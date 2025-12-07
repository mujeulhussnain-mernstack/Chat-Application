import "./App.css";
import Home from "./components/Home";
import Signup from "./components/Signup";
import Login from "./components/Login";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { io } from "socket.io-client";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { setSocket } from "./store/socket.slice";
import { setOnlineUsers } from "./store/user.slice";
const appRouter = createBrowserRouter([
  { path: "/", element: <Home /> },
  { path: "/register", element: <Signup /> },
  { path: "/login", element: <Login /> },
]);

function App() {
  const dispatch = useDispatch();
  const { authUser } = useSelector((store) => store.user);
  useEffect(() => {
    let socket;
    if (authUser) {
      socket = io("https://real-time-chat-application-0bdh.onrender.com", {
        query: { userId: authUser._id },
      });
      dispatch(setSocket(socket));
      socket.on("getOnlineUsers", (onlineUsers) => {
        dispatch(setOnlineUsers(onlineUsers));
      });
      return () => socket.close();
    } else {
      if (socket) {
        socket.close();
        dispatch(setSocket(null));
      }
    }
  }, [authUser]);
  return (
    <div className="h-screen w-screen bg-[url('https://img.freepik.com/free-vector/copy-space-bokeh-spring-lights-background_52683-55649.jpg?semt=ais_hybrid&w=740&q=80')] bg-cover bg-no-repeat bg-center bg-fixed">
      <RouterProvider router={appRouter} />
    </div>
  );
}

export default App;

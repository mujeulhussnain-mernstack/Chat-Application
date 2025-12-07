import { useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { setAuthUser } from "../store/user.slice";
import axios from "axios"
import toast from "react-hot-toast"
import {useDispatch} from "react-redux"
const Login = () => {
  const dipatch = useDispatch()
  const navigate = useNavigate()
  const username = useRef();
  const password = useRef();
  const inputDataHandler = async (e) => {
    e.preventDefault();
    const user = {
      username: username.current.value.trim(),
      password: password.current.value.trim(),
    };
    try {
      const res = await axios.post(
        "https://real-time-chat-application-0bdh.onrender.com/api/v1/user/login",
        user,
        {
          headers: { "Content-Type": "application/json" },
          withCredentials: true,
        }
      );
      if (res.data.success) {
        toast.success(res.data.message);
        const {_id, username, fullName, profilePhoto} = res.data
        const user = {
          _id,
          username,
          fullName, 
          profilePhoto
        }
        dipatch(setAuthUser(user))
        navigate("/");
      }
    } catch (error) {
      toast.error(error.response.data.message);
    }
    username.current.value = "";
    password.current.value = "";
  };
  return (
    <div className="w-screen h-screen flex justify-center items-center">
      <div className="w-90 bg-white rounded-lg py-2 px-4">
        <form onSubmit={inputDataHandler}>
          <h2 className="font-poppins font-bold text-center text-3xl text-purple-600 my-2">
            Welcome Back
          </h2>
          <hr className="border border-pink-600 w-1/2 mx-auto" />
          <input
            type="text"
            placeholder="User name"
            ref={username}
            autoComplete="username"
            className="w-full h-10 my-1 border-b-2 border-purple-500 focus:outline-none pl-2 text-sm font-bold text-purple-600"
          />
          <input
            type="password"
            placeholder="Password"
            autoComplete="new-password"
            ref={password}
            className="w-full h-10 my-1 border-b-2 border-purple-500 focus:outline-none pl-2 text-sm font-bold text-purple-600"
          />

          <button
            type="submit"
            className="w-full h-10 my-1 text-lg font-bold font-poppins text-purple-700 border border-pink-500 rounded-sm cursor-pointer"
          >
            Login
          </button>
          <p className="my-1 text-sm font-poppins font-bold text-purple-400">
            New on this app?{" "}
            <Link to="/register" className="underline text-blue-600">
              Signup
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;

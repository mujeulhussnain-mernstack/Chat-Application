import { useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios"
import toast from "react-hot-toast"
const Signup = () => {
  const navigate = useNavigate()
  const fullname = useRef();
  const username = useRef();
  const password = useRef();
  const confirmPassword = useRef();
  const [gender, setGender] = useState("");
  const inputDataHandler = async (e) => {
    e.preventDefault();
    let fullName = fullname.current.value;
    if (fullName) {
      fullName = fullName[0].toUpperCase() + fullName.slice(1);
    }
    const user = {
      fullName: fullName.trim(),
      username: username.current.value.trim(),
      password: password.current.value.trim(),
      confirmPassword: confirmPassword.current.value.trim(),
      gender,
    };
    try {
      const res = await axios.post("https://real-time-chat-application-0bdh.onrender.com/api/v1/user/register", user, {
        headers:{"Content-Type": "application/json"},
        withCredentials: true
      })
      if(res.data.success) {
        toast.success(res.data.message)
        navigate("/login")
      }
    } catch (error) {
      toast.error(error.response.data.message)
    }
    fullname.current.value = "";
    username.current.value = "";
    password.current.value = "";
    confirmPassword.current.value = "";
    setGender("");
  };
  return (
    <div className="w-screen h-screen flex justify-center items-center">
      <div className="w-90 bg-white rounded-lg py-2 px-4">
        <form onSubmit={inputDataHandler}>
          <h2 className="font-poppins font-bold text-center text-3xl text-purple-600 my-2">
            Create Account
          </h2>
          <hr className="border border-pink-600 w-1/2 mx-auto" />
          <input
            type="text"
            placeholder="Full Name"
            ref={fullname}
            className="w-full h-10 my-1 border-b-2 border-purple-500 focus:outline-none pl-2 text-sm font-bold text-purple-600"
          />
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
          <input
            type="password"
            placeholder="Confirm Password"
            autoComplete="new-password"
            ref={confirmPassword}
            className="w-full h-10 my-1 border-b-2 border-purple-500 focus:outline-none pl-2 text-sm font-bold text-purple-600"
          />
          <div className="my-2">
            <h2 className="text-bold font-lg font-poppins text-purple-700 font-bold inline">
              Gender:
            </h2>
            <div className="inline-flex justify-center items-center">
              <label htmlFor="male" className="mx-1 text-purple-700">
                Male
              </label>
              <input
                type="radio"
                name="gender"
                id="male"
                value="male"
                checked={gender === "male"}
                onChange={(e) => setGender(e.target.value)}
              />
            </div>
            <div className="inline-flex justify-center items-center">
              <label htmlFor="female" className="mx-1 text-pink-700">
                Female
              </label>
              <input
                type="radio"
                name="gender"
                id="female"
                value="female"
                checked={gender === "female"}
                onChange={(e) => setGender(e.target.value)}
              />
            </div>
          </div>
          <button
            type="submit"
            className="w-full h-10 my-1 text-lg font-bold font-poppins text-purple-700 border border-pink-500 rounded-sm cursor-pointer"
          >
            Signup
          </button>
          <p className="my-1 text-sm font-poppins font-bold text-purple-400">
            Already have an account?{" "}
            <Link to="/login" className="underline text-blue-600">
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Signup;

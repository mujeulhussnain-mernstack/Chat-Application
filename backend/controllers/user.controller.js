import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../models/user.model.js";
export const Register = async (req, res) => {
  try {
    const { fullName, username, password, confirmPassword, gender } = req.body;
    if (!fullName || !username || !password || !confirmPassword || !gender) {
      return res
        .status(401)
        .json({ message: "All the fields are require.", success: false });
    }
    if (password !== confirmPassword) {
      return res
        .status(401)
        .json({ message: "Password does not match.", success: false });
    }
    const user = await User.findOne({ username });
    if (user) {
      return res
        .status(401)
        .json({ message: "This username already exist.", success: false });
    }
    const hashedPassword = await bcrypt.hash(password, 12);
    const malePhoto = process.env.MALE_PHOTO;
    const femalePhoto = process.env.FEMALE_PHOTO;
    await User.create({
      fullName,
      username,
      password: hashedPassword,
      gender,
      profilePhoto: gender === "male" ? malePhoto : femalePhoto,
    });

    return res.status(201).json({ message: "Account Created.", success: true });
  } catch (error) {
    console.log(error);
  }
};
export const Login = async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res
        .status(401)
        .json({ message: "All the fields are require.", success: false });
    }
    const user = await User.findOne({ username });
    if (!user) {
      return res
        .status(401)
        .json({ message: "Invalid username and password.", success: false });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res
        .status(401)
        .json({ message: "Invalid username and password.", success: false });
    }
    const token = await jwt.sign({ userId: user._id }, process.env.SECRET_KEY, {
      expiresIn: "1d",
    });
    return res
      .status(200)
      .cookie("token", token, {
        httpOnly: true,
        sameSite: "strict",
        maxAge: 1 * 24 * 60 * 60 * 1000,
      })
      .json({
        message: `Welcome ${user.fullName}`,
        success: true,
        _id: user._id,
        username: user.username,
        fullName: user.fullName,
        profilePhoto: user.profilePhoto,
      });
  } catch (error) {
    console.log(error);
  }
};

export const Logout = async (_, res) => {
  try {
    return res
      .status(200)
      .cookie("token", "", { maxAge: 0 })
      .json({ message: "Logout", success: true });
  } catch (error) {
    console.log(error);
  }
};

export const getOtherUsers = async (req, res) => {
  try {
    const LoggedInUserId = req.id;
    const otherUsers = await User.find({_id: {$ne: LoggedInUserId}}).select("-password");
    return res.status(200).json(otherUsers)
  } catch (error) {
    console.log(error)
  }
}
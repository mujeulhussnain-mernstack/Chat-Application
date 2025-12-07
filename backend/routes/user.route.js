import express from "express";
const router = express.Router();

import isAuthenticated from "../middlewares/isAuthenticated.js";
import { getOtherUsers, Login, Logout, Register } from "../controllers/user.controller.js";

router.route("/register").post(Register);
router.route("/login").post(Login);
router.route("/logout").get(Logout);
router.route("/").get(isAuthenticated, getOtherUsers);

export default router;

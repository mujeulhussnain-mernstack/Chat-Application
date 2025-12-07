import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import {app, server} from "./socket/socket.js"
import path from "path";
dotenv.config({});

import userRoute from "./routes/user.route.js"
import messageRoute from "./routes/message.route.js"

const __dirname = path.resolve();

app.use(express.json());
app.use(cors({ origin: "https://real-time-chat-application-0bdh.onrender.com", credentials: true }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use("/api/v1/user", userRoute)
app.use("/api/v1/message", messageRoute)

import dbConnection from "./utils/dbConnection.js"

app.use(express.static(path.join(__dirname, "/frontend/dist")));

app.get(/.*/, (_, res) => {
  res.sendFile(path.join(__dirname, "frontend", "dist", "index.html"));
});

const PORT = process.env.PORT || 4040;
server.listen(PORT, async () => {
  await dbConnection();
  console.log(`Server is running at http://localhost:${PORT}`);
});
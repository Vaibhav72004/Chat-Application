// Isme hum apne backend server ka main entry point banayenge.
// Ek basic se server bnaya jo port 3000 pe chalega.

// Pehle Node.js me CommonJS module system hota tha (require aur module.exports).
// ES6 ke baad hum apne backend me bhi ES Modules (ESM) use kar sakte hain (import aur export).

import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import userRoute from "./routes/user.route.js";
import path from 'path';
import messageRoute from "./routes/message.route.js";
import { app, server } from './SocketIO/server.js';

dotenv.config();

// Ye ek middleware hai jo incoming request ka JSON body parse karke usko JavaScript object bana deta hai.
// middleware
app.use(express.json());
app.use(cookieParser());
// app.use(cors());
app.use(cors({
  origin: "http://localhost:3001", // React ka default dev server  // Taki local host me cookies save ho ske
  credentials: true
}));


const PORT = process.env.PORT || 4001
const URI = process.env.MONGODB_URI

// Database se connection establish kiya
try {
  mongoose.connect(URI)
  console.log("Connected to MongoDB")
} catch (error) {
  console.log(error)
}

// routes
app.use("/api/user", userRoute);
app.use("/api/message", messageRoute);


// Code for deployemnt
if(process.env.NODE_ENV === "production"){
  const dirPath = path.resolve();
  app.use(express.static("./frontend/dist"))
  app.get("/*splat", (req, res) => {
    res.sendFile(path.resolve(dirPath, "./frontend/dist", "index.html"));
  })

}



server.listen(PORT, () => {
  console.log(`Server is Running on port ${PORT}`)
})

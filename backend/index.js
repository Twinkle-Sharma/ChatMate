// backend/server.js
import express from "express";

import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import cors from "cors";
import connectDB from "./config/database.js";
import userRoute from "./routes/userRoutes.js";
import messageRoute from "./routes/messageRoute.js";

// Import Express app and HTTP server from socket.js
import { app, server } from "./socket/socket.js";
import path from 'path';

dotenv.config();

const PORT = process.env.PORT || 8080;

const _dirname = path.resolve();


// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());

app.use(cors({
    origin: 'https://chatmate-1-ujp0.onrender.com',
    credentials: true
}));

// Routes
app.use("/api/v1/user", userRoute);
app.use("/api/v1/message", messageRoute);

app.use(express.static(path.join(_dirname, "/frontend/dist")));

app.get(/.*/, (_, res) => {
    res.sendFile(path.resolve(_dirname, "frontend", "dist", "index.html"));
});


// Start server
server.listen(PORT, () => {
    connectDB();
    console.log(`Server listening on port ${PORT}`);
});

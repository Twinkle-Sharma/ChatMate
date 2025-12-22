// backend/socket.js
import { Server } from "socket.io";
import http from "http";
import express from "express";

const app = express();
const server = http.createServer(app);




// Initialize Socket.IO
const io = new Server(server, {
    cors: {
        origin: ['https://chatmate-1-ujp0.onrender.com/'],
        methods: ['GET', 'POST'],
        credentials: true
    }
});

// Function to get a receiver's socket ID
export const getReceiverSocketId = (receiverId) => {
    return userSocketMap[receiverId];
};

// Mapping of userId -> socketId
const userSocketMap = {}; 

// Socket.IO connection
io.on('connection', (socket) => {
    const userId = socket.handshake.query.userId;

    if (userId !== undefined) {
        userSocketMap[userId] = socket.id;
    }

    // Broadcast online users
    io.emit('getOnlineUsers', Object.keys(userSocketMap));

    socket.on('disconnect', () => {
        console.log('user disconnected', socket.id);
        delete userSocketMap[userId];
        io.emit('getOnlineUsers', Object.keys(userSocketMap));
    });
});

export { app, server, io };




// export {app, io, server} 

import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Signup from './components/Signup';
import HomePage from './components/HomePage';
import Login from './components/Login';
import "./App.css"
import { useDispatch, useSelector } from 'react-redux';
import io from 'socket.io-client';
import { useState } from 'react';
import { useEffect } from 'react';

import { setOnlineUsers } from './redux/userSlice';
import { setSocket } from './redux/socketSlice';





// import tailwind from "tailwindcss";
const router = createBrowserRouter([
  {
    path: "/",
    element: <Signup />  // default page
  },
  {
    path: "/login",
    element: <Login />
  },
  {
    path: "/home",
    element: <HomePage />
  }
]);

const App = () => {

  const { authUser } = useSelector(store => store.user);
   const { socket } = useSelector(store => store.socket);
  const dispatch = useDispatch();

  useEffect(() => {
    if (authUser) {
      const socket = io('https://chatmate-1-ujp0.onrender.com/', {
        withCredentials: true,
        query:{
          userId:authUser._id
        }
      });
      dispatch(setSocket(socket));

      socket.on('getOnlineUsers', (onlineUsers) => {
        console.log("Connected to server:", socket.id);
        dispatch(setOnlineUsers(onlineUsers));
      });

      return () => socket.disconnect(); // cleanup on unmount
    }

    else{
      if(socket){
        socket.close();
        dispatch(setSocket(null));
      }
    }
  }, [authUser]);

  return (
    <div className='p-4 h-screen flex items-center justify-center'>
      <RouterProvider router={router} />
      
    </div>
  )
}

export default App

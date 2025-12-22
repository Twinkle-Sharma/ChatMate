import React, { useState } from 'react'
import { BiSearchAlt2 } from "react-icons/bi";
import OtherUsers from './OtherUsers';
import axios from 'axios';
import toast from 'react-hot-toast';
import {useNavigate} from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { setAuthUser, setOtherUsers } from '../redux/userSlice';



const Sidebar = () => {
    const [search,setSearch] = useState("");
    const {otherUsers} = useSelector(store=>store.user);
    const dispatch = useDispatch();

    const navigate = useNavigate();
    const logoutHandler = async()=>{


        try {

            const res = await axios.get(`https://chatmate-1-ujp0.onrender.com/api/v1/user/logout`);
            navigate("/login");
            toast.success(res.data.message);
            dispatch(setAuthUser(null));

        } 
        catch (error) {
            console.log(error);
        }
    }

    const searchSubmitHandler = (e)=>{
        e.preventDefault();
        // alert(search);
        const conversationUser = otherUsers?.find((user)=> user.fullName.toLowerCase().includes(search.toLowerCase()));
        if(conversationUser){
            dispatch(setOtherUsers([conversationUser]));
        }
        else{
            toast.error("User not found !");
        }
    }

    return (
        <div className='border-r border-slate-500 p-4 flex flex-col'>
            <form onSubmit={searchSubmitHandler} action="" className='flex items-center gap-2'>
                <input
                    value={search}
                    onChange={(e)=>setSearch(e.target.value)}
                    className="input input-bordered w-full p-2 h-10 rounded-md outline-none bg-gray-200 text-black"
                    type="text"
                    placeholder="Search..."
                />

                <button type='submit' className='h-10 w-10 flex items-center justify-center bg-zinc-500
         text-white rounded-r-md hover:bg-zinc-600 transition'>
                    <BiSearchAlt2 className='w-6 h-6 outline-none' />
                </button>
            </form>
           <div className="divider before:bg-gray-400 after:bg-gray-400"></div>


            <OtherUsers />
           
           <div className='mt-2'>
            <button onClick={logoutHandler} className='btn btn-sm'>
                Logout
            </button>
           </div>

        </div>
    )
}

export default Sidebar

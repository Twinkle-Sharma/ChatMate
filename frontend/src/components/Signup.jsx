import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios';
import toast from 'react-hot-toast';


const Signup = () => {

  const navigate = useNavigate();
const [user, setUser] = useState({
  fullName:"",
  username:"",
  password:"",
  confirmPassword:"",
  gender:""
});

const handleCheckbox = (gender)=>{
  setUser({...user, gender})
};

const onSubmitHandler = async(e)=>{
  e.preventDefault();
  try {
    
    const res = await axios.post(`https://chatmate-1-ujp0.onrender.com/api/v1/user/register`,user,{
      headers: {
        "Content-Type":'application/json'
      },
      withCredentials:true
    });

    if(res.data.success){
      navigate('/login');
      toast.success(res.data.message);

    }

    console.log(res);
  }
   catch (error) {
    toast.error(error.response.data.message);
    console.log(error);
  }
 
  setUser({
     fullName:"",
  username:"",
  password:"",
  confirmPassword:"",
  gender:""
  })

}

  return (
    <div className='min-w-96 mx-auto'>
      <div className='w-full p-6 rounded-lg shadow-md bg-gray-400 
  h-full w-full bg-gray-400 rounded-md bg-clip-padding backdrop-filter backdrop-blur-md 
  bg-opacity-10 border border-gray-100'>

        <h1 className='text-3xl font-bold text-center mb-4 text-black'>Signup</h1>
        <form onSubmit={onSubmitHandler} action="" className="flex flex-col gap-4">
          <div>
            <label className="label p-2">
              <span className="text-base label-text  text-white">Full Name</span>
            </label>
            <input value={user.fullName} 
            onChange={(e)=>setUser({...user, fullName:e.target.value})}
              className="w-full p-2 rounded-md outline-none input input-bordered h-10"
              type="text"
              placeholder="Enter your Name"
            />
          </div>

          <div>
            <label className="label p-2">
              <span className="text-base label-text  text-white">Username</span>
            </label>
            <input  value={user.username}
            onChange={(e)=>setUser({...user, username:e.target.value})}
              className="w-full p-2 rounded-md outline-none input input-bordered h-10"
              type="text"
              placeholder="Enter your username"
            />
          </div>

          <div>
            <label className="label p-2">
              <span className="text-base label-text  text-white">Password</span>
            </label>
            <input value={user.password}
            onChange={(e)=>setUser({...user, password:e.target.value})}
              className="w-full p-2 rounded-md outline-none input input-bordered h-10"
              type="password"
              placeholder="Enter your password"
            />
          </div>

          <div>
            <label className="label p-2">
              <span className="text-base label-text  text-white">Confirm Password</span>
            </label>
            <input  value={user.confirmPassword}
            onChange={(e)=>setUser({...user, confirmPassword:e.target.value})}
              className="w-full p-2 rounded-md outline-none input input-bordered h-10"
              type="password"
              placeholder="Confirm your password"
            />
          </div>
         <div>
         <label  className=' text-white'>Gender</label>
          <div className='flex items-center my-2 ml-2'>
            
            <div className='flex items-center'>
              <p className='text-white'>Male</p>
              <input type="checkbox"
              checked={user.gender==="male"}
              onChange={()=>handleCheckbox("male")}
               defaultChecked className="checkbox m-2 bg-black" />
            </div>

            <div className='flex items-center'>
              <p className='text-white'>Female</p>
              <input type="checkbox" 
                checked={user.gender==="female"}
              onChange={()=>handleCheckbox("female")}
              defaultChecked className="checkbox m-2  bg-black" />
            </div>
          </div>

       </div>
          
            <p className='text-center my-2  text-white'>Already have an account?  <Link to="/login">Signin</Link>
            </p>
           
         
          
          <div>
            <button type='submit'
              className="w-full mt-1 py-2 rounded-md bg-slate-800 text-white 
               font-semibold border border-slate-700 
               hover:bg-slate-700 transition-all duration-300"
  >
            Signup
              </button>
          </div>

        </form>

      </div>
    </div>
  )
}

export default Signup

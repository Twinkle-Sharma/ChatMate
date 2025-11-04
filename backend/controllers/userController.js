import { User } from "../models/userModel.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const register = async(req,res)=>{

    try{
      const {fullName, username, password, confirmPassword, gender} = req.body;

      if(!fullName || !username|| !password|| !confirmPassword|| !gender){
        return res.status(400).json({message:"All fields are required"});
      }

      if(password !== confirmPassword){
        return res.status(400).json({message:"Password do not match"});
      }

      const user = await User.findOne({username});
      if(user){
         return res.status(400).json({message:"Username already exists try again"});
      }

      const hashedPassword = await bcrypt.hash(password, 10);
       
      const maleProfilePhoto = `https://avatar.iran.liara.run/public/boy?username=${username}`;
      const femaleProfilePhoto = `https://avatar.iran.liara.run/public/girl?username=${username}`;

      await User.create({
        fullName,
        username,
        password:hashedPassword,
        profilePhoto: gender === "male" ? maleProfilePhoto : femaleProfilePhoto,
        gender
      });

       res.status(201).json({ message: "User registered successfully" ,
        success:true
       });
       
    }

    catch(error){
      console.log(error);
    }

};


export const login = async(req,res)=>{
    try {
        const {username ,password} = req.body;
       
        //check feilds are empty or not
      if(!username || !password){
        return res.status(400).json({message:"All fields are required"});
      };
    
      //check user exists or not in database
      const user = await User.findOne({username});
      if(!user){
        return res.status(400).json({
            message:"Incorrect username or password",
            success:true
        })
      };
    // check password match with the database password or not
      const isPasswordMatch = await bcrypt.compare(password, user.password);
      if(!isPasswordMatch){
         return res.status(400).json({
            message:"Incorrect username or password",
            success:true
        })
      };  

      //provide jwt token to user
      const tokenData = {
        userId:user._id
      };
      const token = await jwt.sign(tokenData, process.env.JWT_SECRET_KEY, {expiresIn:'1d'});

      //to store in browser cookie
      return res.status(200).cookie("token",token, {maxAge:1*24*60*60*1000, httpOnly:true,sameSite:'strict'}).json({
        _id:user._id,
        username:user.username,
        fullName:user.fullName,
        profilePhoto:user.profilePhoto
      });


     
    } 
    
    catch (error) {
        console.log(error);
    }
};


export const logout = (req,res)=>{

    try {//remove token value 
      return res.status(200).cookie("token", "",{maxAge:0}).json({
        message:"User Logged out successfully"
      } ) 
    }
    
    catch (error) {
       console.log(error); 
    }

};

export const getOtherUsers = async(req,res)=>{
    try {
        const loggedInUserId = req.id;
        const otherUsers = await User.find({_id:{$ne:loggedInUserId}}).select("-password");
        return res.status(200).json({otherUsers})
    } 
    catch (error) {
     console.log(error);   
    }
}
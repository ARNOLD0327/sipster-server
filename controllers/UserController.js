import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import User from "../models/User.js";
import axios from "axios";
export const registerUser=async(req,res)=>{
    try{
        const{name,email,password}=req.body;
        const existingUser=await User.findOne({email});
        if(existingUser){
            return res.status(400).json({message:"user already exists"});
        }
        const hashedPassword=await bcrypt.hash(password,10);
        const user=await User.create({name,email,password:hashedPassword});
        res.status(201).json({message:"user created successfully",data:"signup success"});
    }
    catch(err){
        console.log("the err",err);
        res.status(500).json({message:"Failed to register user"});
    }
} 

export const loginUser=async(req,res)=>{
    try{
        const{email,password}=req.body;
        const exisiting=await User.findOne({email})
        if(!exisiting){
         return res.status(404).json({message:"user not found"})
        }
        const iscorrect=await bcrypt.compare(password,exisiting.password);
        if(iscorrect){
            const token=jwt.sign({id:exisiting._id},"hello")
            res.status(200).json({token})
        }
        else{
            res.status(401).json({message:"your password is wrong!"});
        }
    }
    catch(err){
        console.log("the err",err);
        res.status(500).json({message:"Failed to login"});
    }
}
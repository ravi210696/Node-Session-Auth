import {User} from '../../models/user.js';
import bcrypt from 'bcrypt';
import mongoose from "mongoose";

export const isUserExist=async(body)=>{
    try{
        const {email,password}=body
        const query={
            email
        }
        const existingUser = await User.findOne(query);
        if (!existingUser) return { status: false, message: "User Not Found" };
        return { status: true, message: "User  exists",data:existingUser };
        
    }catch(error){
        console.log("....error in services...",error.message)
        throw error
    }
}


export const isUserPasswordCheck=async(body)=>{
    try{
        const {email,password,user}=body
        const existingPassword=user.password
        const checkPassword = await bcrypt.compare(password, existingPassword)
        if (!checkPassword) return { status: false, message: "Passowrd Mismatch" };
        return {status:true,message:'Password Matches'}
        
    }catch(error){
        console.log("....error in services...",error.message)
        throw error
    }
}
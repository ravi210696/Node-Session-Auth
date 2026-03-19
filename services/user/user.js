import {User} from '../../models/user.js';
import bcrypt from 'bcrypt';
import mongoose from "mongoose";

export const createUser=async(body)=>{
    try{

        const {userName,email,password}=body
        const hashedPassword=await bcrypt.hash(password,10)
        const query={
            userName,
            email,
            password:hashedPassword
        }

        await User.create(query)
        return {status:true,message:'User Created'}

    }catch(error){
        console.log("....error in services...",error.message)
        throw error
    }
}


export const updateUserInfo=async(body)=>{
    try{

        const {_id,userName,email,password,userId}=body
        const updateKeys=["userName","email","password"]
        const updateObj={}
        // if(!body?._id)return {status:false,message:'userId is required for user update'}
        
        // if (!mongoose.Types.ObjectId.isValid(_id)) {
        //     return {status:false,message:"Invalid ID"};
        // }
        
        for(const key of updateKeys){
            if(key=='password' && body.password){
                const hashedPassword=await bcrypt.hash(password,10)
                updateObj["password"]=hashedPassword
                continue
            }
            if(key==="_id")continue
            if (body[key] !== undefined) {
                updateObj[key] = body[key];
            }
        }

        if(Object.keys(updateObj).length<1) return {status:false,message:'failed to update user'}
       
       
        await User.findByIdAndUpdate(userId,{$set:updateObj},{ new: true,runValidators: true})
        return {status:true,message:'User Updated'}

    }catch(error){
        console.log("....error in services...",error.message)
        throw error
    }
}


export const getUsers=async(body)=>{
    try{
        const{page=1,limit=10}=body
        const skip=(page-1)*limit
        const users=await User.find({}).sort({}).skip(skip).limit(limit)
        const total=await User.countDocuments();
        console.log("...users...",users)
        if(!users?.length)return {status:false,message:'No Data Found'}
        return {
            status: true,
            total,
            page,
            limit,
            data: users
        };

    }catch(error){
        console.log("....error in services...",error.message)
        throw error
    }
}



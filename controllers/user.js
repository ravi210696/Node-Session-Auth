import *  as user from '../services/user/user.js';
import * as userService from '../services/user/userServices.js';
import * as apiResponse from '../helper/apiResponse.js';

export const addUser=async(req,res,next)=>{
    try{
        const result=await user.createUser(req.body)
        if(result.status)return next()
        return apiResponse.validationErrorWithData(res,'failed to create user')
        
    }catch(error){
        console.log(".....error...",error.message)
        return apiResponse.somethingResponse(res,error.message)
    }
}


export const isUserExist=async(req,res,next)=>{
    try{
        const result=await userService.isUserExist(req.body)
        // console.log("....result...",result)
        if(result?.status){
            req.body.user=result.data
            console.log("....result...",req.body.user)
            return next()
        }
    
        if(!result.status)return apiResponse.validationErrorWithData(res,'Account Not Exist,Please SignUp')
        return next()
        
    }catch(error){
        console.log(".....error...",error.message)
        return apiResponse.somethingResponse(res,error.message)
    }
}

export const isUserAlreadyExist=async(req,res,next)=>{
    try{
        const result=await userService.isUserExist(req.body)
        
        if(result.status)return apiResponse.validationErrorWithData(res,'Account alreaday Exist,Please Login')
        return next()
        
    }catch(error){
        console.log(".....error...",error.message)
        return apiResponse.somethingResponse(res,error.message)
    }
}

export const isChecKPassword=async(req,res,next)=>{
    try{
        const result=await userService.isUserPasswordCheck(req.body)
        console.log("...result..",result)
        if(!result.status)return apiResponse.validationErrorWithData(res,'Check Either Email Or Passowrd')
        return next()
        
    }catch(error){
        console.log(".....error...",error.message)
        return apiResponse.somethingResponse(res,error.message)
    }
}


export const updateUserInfo=async(req,res,next)=>{
    try{
        const userId = req.session.user?.id;  // ✅ from session

        console.log("....userId..",userId)

        if (!userId) {
            return apiResponse.validationErrorWithData(res, 'Unauthorized');
        }
        req.body.userId=userId
        const result=await user.updateUserInfo(req.body)
        // console.log("....result...",result)
        if(result.status)return next()
        return apiResponse.validationErrorWithData(res,'Failed to update user')
        
    }catch(error){
        console.log(".....error...",error.message)
        return apiResponse.somethingResponse(res,error.message)
    }
}


export const getUsers=async(req,res,next)=>{
    try{
        const result=await user.getUsers(req.body)
        // console.log("....result...",result)
        if(result?.status){
            req.body.data={totalRecord:result.total,page:result.page,limit:result.limit,data:result?.data || []}
            // console.log("....result...",req.body.user)
            return next()
        }
    
        return apiResponse.notFoundResponse(res,'No data found')
        
        
    }catch(error){
        console.log(".....error...",error.message)
        return apiResponse.somethingResponse(res,error.message)
    }
}

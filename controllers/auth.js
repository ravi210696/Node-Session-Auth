import * as apiResponse from '../helper/apiResponse.js';


export const authLogIn=async(req,res,next)=>{
    try{
        req.session.isAuthicated = true
        req.session.person =  req.body.user.userName
        req.session.user = {
            id: req.body.user._id.toString(),
            email: req.body.user.email
        };
        return next()
        
    }catch(error){
        console.log(".....error...",error.message)
        return apiResponse.somethingResponse(res,error.message)
    }
}

export const isAuth=(req,res,next)=>{
    try{
        if(req.session.isAuthicated)return next()
        return apiResponse.validationErrorWithData(res,'UnAuthorized')

    }catch(error){
        console.log("...error...",error.message)
        return apiResponse.somethingResponse(res,error.message)
        
    }
}
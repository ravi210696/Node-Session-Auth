import { Router } from 'express';
import * as apiResponse from '../helper/apiResponse.js';
import * as user from '../controllers/user.js';
import * as auth from '../controllers/auth.js';

const router=Router();



router.post('/register',
    user.isUserAlreadyExist,
    user.addUser,
    (req,res)=>{
       return apiResponse.successResponse(res,'User Added Succesfully')
    }
)


router.post('/login',
    user.isUserExist,
    user.isChecKPassword,
    auth.authLogIn,
    (req,res)=>{
       return apiResponse.successResponse(res,'User LogIn  Succesfully')
    }
)


router.post('/update/user-info',
    auth.isAuth,
    user.updateUserInfo,
    (req,res)=>{
       return apiResponse.successResponse(res,'User Details Updated Succesfully')
    }
)

router.post('/users',
    auth.isAuth,
    user.getUsers,
    (req,res)=>{
       return apiResponse.successResponseWithData(res,'User Details Updated Succesfully',req.body.data)
    }
)





export default router;
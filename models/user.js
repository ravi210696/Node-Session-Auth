import mongoose from "mongoose"
// import {create} from '../helper/mongo.js'

// const collection_name='user'

// export const createUser=async(body)=>{
//     try{
//         const {userName,email,password}=body
//         const query={
//             userName,
//             email,
//             password
//         }

//         return await create(query,collection_name)

//     }catch(error){
//         console.log("...error..",error.message)
//         throw error
//     }
// }

const userSchema= new mongoose.Schema({
    userName:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    }

},
    {
         timestamps: true // createdAt, updatedAt
    }
)

export const User= mongoose.model('User',userSchema)


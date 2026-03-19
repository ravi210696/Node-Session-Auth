import { Collection } from "mongoose";
import { connectDB } from "../config/mongoConfig";

export const create=async(query,collection_name)=>{
    try{
        const db=await connectDB()
        const collection= db.collection(collection_name)
        const result=await collection.insertOne(query)

        return {status:true,data:result}
    }catch(error){
        console.log("..error..",error.message)
        throw error
    }
}
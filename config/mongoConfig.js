    import mongoose from 'mongoose';
    import dotenv from 'dotenv';

    
    dotenv.config()


    const hostname=process.env.MONGO_HOSTNAME
    const port=process.env.MONGO_PORT
    const dbName=process.env.MONGO_DBNAME

    const uri=process.env.MONGO_URI || `mongodb://${hostname}:${port}/${dbName}`

    export const connectDB=async()=>{
        try{

            await mongoose.connect(uri)
            console.log("...Mongo DB Connected Successfully...")
            // return db

        }catch(error){
            console.log("...DB Connection Failed...",error.message)
            process.exit(1)
        }
    }
import express from 'express';
import dotenv from 'dotenv';
import apiRoute from './routes/apiRoutes.js';
import { connectDB } from './config/mongoConfig.js';
import sessionMiddleware from './config/sessionConfig.js';

dotenv.config()
const app=express()

//DB Connect
connectDB()

//session use
app.use(sessionMiddleware)

app.use(express.json())
app.use('/session',apiRoute)

const port=process.env.PORT
app.listen(port,()=>{
    console.log(`Server is running on port ${port}`)
})
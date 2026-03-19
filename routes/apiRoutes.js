import express from 'express';
import auth from './auth.js'

const app=express();

app.use('/auth',auth);

export default app;
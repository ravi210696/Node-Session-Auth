import session  from "express-session";
import  MongoDBStore  from "connect-mongodb-session";
import dotenv from 'dotenv';


dotenv.config()


const hostname=process.env.MONGO_HOSTNAME
const port=process.env.MONGO_PORT
const dbName=process.env.MONGO_DBNAME

const uri=process.env.MONGO_URI || `mongodb://${hostname}:${port}/${dbName}`

console.log("...uri..",uri)

const MongoStore=MongoDBStore(session)

const store=new MongoStore({
    uri:uri,
    collection:'mySession'
})

const sessionMiddleware=session({
    secret:'This is a Secret',
    resave:false,
    saveUninitialized:false,
    store:store
})

export default sessionMiddleware

import express from 'express';
import dotenv from 'dotenv';
import {DBConnection} from './config/DBConn.js';
import {UserRouter} from './routes/UserRoute.js';
import {TaskRouter} from './routes/TaskRoute.js';
import cookieParser from 'cookie-parser';
import { createClient } from 'redis';

dotenv.config();

const app = express();

app.use(cookieParser());

const port = process.env.PORT || 6000

app.use(express.json())



// export const redisClient = createClient({
//     url: "redis://127.0.0.1:6379"
// });

// export const redisClient = new createClient();
// await redisClient.connect();

DBConnection();
console.log("redis is running...")


app.listen(port,()=>{
    console.log("app is runnning on port",port);
})

app.get("/",(req,res)=>{
    res.send("App is Running...");
})

app.use("/api/user/",UserRouter)
app.use("/api/task/",TaskRouter)


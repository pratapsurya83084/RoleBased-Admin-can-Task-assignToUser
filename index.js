import express from 'express';
import dotenv from 'dotenv';
import {DBConnection} from './config/DBConn.js';
import {UserRouter} from './routes/UserRoute.js';
import {TaskRouter} from './routes/TaskRoute.js';
import cookieParser from 'cookie-parser';

dotenv.config();

const app = express();

app.use(cookieParser());

const port = process.env.PORT || 6000

app.use(express.json())

DBConnection();


app.listen(port,()=>{
    console.log("app is runnning on port",port);
})

app.get("/",(req,res)=>{
    res.send("App is Running...");
})

app.use("/api/user/",UserRouter)
app.use("/api/task/",TaskRouter)


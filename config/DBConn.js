import mongoose  from "mongoose";
import dotenv from 'dotenv';

export const DBConnection = async()=>{

 const url = process.env.DB_URL;

try {
     const conn = await mongoose.connect(url);
    
     if (!conn) {
        console.log("mongoose Connection Failed...")
        return ;
     }
    
     console.log("Mongoose connection SUccessfully...")
} catch (error) {
    console.log("error while connecting database..",error);
    return;
}

}
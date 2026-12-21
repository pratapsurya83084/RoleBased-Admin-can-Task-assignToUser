import mongoose from "mongoose";


const UserSchema = new mongoose.Schema({

    name:{
      type:String,
      require:true
    },
    password:{
        type:String,
        require:true
    },
    email:{

        type:String,
        require:true
    },
    role:{
        type:String,
        require:true,
        enum:["User","Admin"]
    }
},{timestamps:true})





export const User = mongoose.model("User",UserSchema);



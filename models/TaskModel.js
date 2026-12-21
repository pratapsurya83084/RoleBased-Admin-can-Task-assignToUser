import mongoose from "mongoose";

const TaskSchema = new mongoose.Schema({

    title:{
        type:String,
        require:true
    },
    desc:{
        type:String,
        require:true
    },
    assignTo:{ // userId
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    },
    assignedBy:{ // admin id here should
          type:mongoose.Schema.Types.ObjectId,
          ref:"User"
    }

},{
    timestamps:true
})


export const TaskModel = mongoose.model("Task",TaskSchema);
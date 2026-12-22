import { TaskModel } from "../models/TaskModel.js";
// import {redisClient} from '../index.js';
import { createClient } from "redis";


export const createTask = async (req, res) => {
    // assign task to specific user
    const { title, desc } = req.body;

    const userId = req.params.id; // take from frontend through url params
    // console.log("userId :",userId)
    //take role and check role is Admin then can only create and Assign task
    const role = req.user.role;
    // console.log("userRole :",role);
    const assignedBy = req.user.id; // take from only AdminId
    // console.log("assignBy :",assignedBy);
    try {
        if (role === "Admin") {
            //then assigned task to Specific user
            const TaskCreateAndAssigned = await TaskModel.create({
                title,
                desc,
                assignTo: userId,
                assignedBy: assignedBy,
            });

            if (TaskCreateAndAssigned) {
                return res.status(201).json({
                    message: "Task is created and Assigned",
                    success: true,
                    TaskCreateAndAssigned,
                });
            }

            return res.status(400).json({
                message: "Task Creation is Failed",
                success: false,
            });
        } else {
            return res.status(405).json({
                message: "UnAuthorized User",
                success: false,
            });
        }
    } catch (error) {
        console.log("error while creating Assigned Task:", error);
    }
};

export const redisClient = new createClient();
await redisClient.connect();


export const getUserSpecificTask = async (req, res) => {
    const userId = req.user.id;
    try {

        const redisKey = `tasks:${userId}`;    
        const getData = await redisClient.get(redisKey);

        if (getData) {

            // console.log("Redis cache data");

            return res.status(200).json({
                message: "Your Task",
                success: true,
                TaskWithUser: JSON.parse(getData),
            });
        }
        const TaskWithUser = await TaskModel.find({
            assignTo: userId,
        }).populate("assignTo");

        if (TaskWithUser.length === 0) {
            return res.status(404).json({
                message: "Task Not Found",
                success: false,
            });
        }

        // Set data in Redis
        await redisClient.set(
            redisKey,
            JSON.stringify(TaskWithUser),
            { EX: 3600 }
        );

        return res.status(200).json({
            message: "Your Task",
            success: true,
            TaskWithUser,
        });

    } catch (error) {

        console.log(
            "Error while retrieving user specific Task:",
            error
        );

        return res.status(500).json({
            message: "Internal Server Error",
            success: false,
        });
    }
};

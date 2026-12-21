import express from 'express';
import { AuthMiddleware } from '../middleware/AuthMiddleware.js';
import { createTask, getUserSpecificTask } from '../controllers/Task.js';


const route = express.Router();



route.post("/create-task/:id",AuthMiddleware,createTask);
route.post("/get-user-task",AuthMiddleware,getUserSpecificTask);


export const TaskRouter = route;
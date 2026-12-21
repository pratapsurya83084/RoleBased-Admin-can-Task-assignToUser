import express from 'express';
import { UserCreate, UserLogin } from '../controllers/UserController.js';

const route = express.Router();



route.post("/create-user",UserCreate);
route.post("/login-user",UserLogin);


export const UserRouter = route;
import { User } from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

export const UserCreate = async (req, res) => {
    const { name, password, email, role } = req.body;

    if (!name && !password && !email && !role) {
        return res.status(400).json({
            message: "All Fields are Required",
            success: false,
        });
    }

    try {
        //cheeck user is already exists if yes then ret sms

        const isExistsUser = await User.findOne({ email: email });
        if (isExistsUser) {
            return res.status(400).json({
                message: "User Already Exists",
                success: false,
            });
        }

        //eslse create user with hashed password
        const hashPass = bcrypt.hashSync(password, 10);

        const userCreate = await User.create({
            name,
            password: hashPass,
            email,
            role,
        });

        if (!userCreate) {
            return res.status(201).json({
                message: "User creation failed",
                success: false,
            });
        }

        userCreate.save();

        return res.status(201).json({
            message: "User is created SuccessFully",
            success: true,
            userCreate,
        });
    } catch (error) {
        console.log("error while creatuing user :", error);
        return;
    }
};

//login api
export const UserLogin = async (req, res) => {
    const { email, password, role } = req.body;

    if (!email && !password & !role) {
        return res.status(400).json({
            message: "All Fields are Required",
            success: false,
        });
    }

    try {
        //find by mail
        const checkUser = await User.findOne({ email });

        if (!checkUser) {
            return res.status(400).json({
                message: "User Not found",
                success: false,
            });
        }

        const passIsmatch = bcrypt.compareSync(password, checkUser.password);
        const secretkey = "##AnPra!2tap00!@shi$$suryawanshi_swi#&";

        // console.log("secreet key is reciedved :", secretkey);
        // return;

        const token = jwt.sign(
            { role: checkUser.role, id: checkUser._id },
            secretkey,
            { expiresIn: "20min" },
        );

        if (passIsmatch && checkUser.role == role) {
            res.cookie("jwtToken", token, {
                httpOnly: true,
                secure: true,
                maxAge: 3600000,
            });

            return res.status(200).json({
                message: "User Login SuccessFull",
                success: true,
                token,
            });
        } else {
            return res.status(400).json({
                message: "User Not Found",
                success: false,
            });
        }
    } catch (error) {
        console.log("error while Login User : ", error);
        return;
    }
};

import { generateToken } from "../lib/utils.js";
import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import cloudinary from "../lib/cloudinary.js";

export const signup = async (request, response) => {
    const { fullName, email, password } = request.body;
    try {
        if (!fullName || !email || !password) {
            return response.status(400).json({ message: "All fields are required" });
        }

        if (password.length < 6) {
            return response.status(400).json({ message: "Password must be at least 6 characters long" });
        }

        const findUser = await User.findOne({email});

        if (findUser) return response.status(400).json({ message: "Email already exists" });

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = await User({
            fullName,
            email,
            password: hashedPassword
        });

        if (newUser) {
            generateToken(newUser._id, response);
            await newUser.save();

            response.status(201).json({
                _id: newUser._id,
                fullName: newUser.fullName,
                email: newUser.email,
                profilePic: newUser.profilePic
            });
        } else {
            response.status(400).json({ message: "Invalid user data" });
        }

    } catch(error) {
        console.log("Error in signup controller", error.message);
        response.status(500).json({ message: "Internal Server Error"});
    }
}

export const login = async (request, response) => {
    const { email, password } = request.body;
    try {
        const findUser = await User.findOne({email});

        if (!findUser) {
            return response.status(404).json({ message: "Invalid credentials" });
        }

        const isPasswordCorrect = await bcrypt.compare(password, findUser.password);
        if (!isPasswordCorrect) {
            return response.status(404).json({ message: "Invalid credentials" });
        }

        generateToken(findUser._id, response);
        
        response.status(200).json({
            _id: findUser._id,
            fullName: findUser.fullName,
            email: findUser.email,
            profilePic: findUser.profilePic
        });

    } catch(error){
        console.log("Error in login controller", error.message);
        response.status(500).json({ message: "Internal Server Error" });
    }
}

export const logout = (request, response) => {
    try {
        response.cookie("jwt", "", {maxAge: 0});
        response.status(200).json({ message: "Logged out successfully!" });

    } catch(error) {
        console.log("Error in logout controller", error);
        response.status(500).json({ message: "Internal Server Error" });
    }
}

export const updateProfile = async (request, response) => {
    try {
        const { profilePic } = request.body;
        const userId = request.user._id;

        if (!profilePic) {
            return response.status(400).json({ message: "Profile picture is required" });
        }

        const uploadResponse = await cloudinary.uploader.upload(profilePic);
        const updatedUser = await User.findByIdAndUpdate(userId, {profilePic: uploadResponse.secure_url}, {new: true});

        response.status(200).json(updatedUser);

    } catch(error) {
        console.log("Error in updateProfile controller", error);
        response.status(500).json({ message: "Internal Server Error" });
    }
}

export const checkAuth = (request, response) => {
    try {
        response.status(200).json(request.user);
    } catch(error) {
        console.log("Error in checkAuth controller", error);
        response.status(500).json({ message: "Internal Server Error" });
    }
}
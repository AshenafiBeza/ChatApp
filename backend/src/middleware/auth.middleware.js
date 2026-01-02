import jwt from "jsonwebtoken";
import User from "../models/user.model.js";

export const protectRoute = async (request, response, next) => {
    try {
        const token = request.cookies.jwt;

        if (!token) {
            return response.status(401).json({ message: "Unauthorized — No Token Provided"});
        }

        const decodedToken = jwt.verify(token, process.env.JWT_SECRET);

        if (!decodedToken) {
            return response.status(401).json({ message: "Unauthorized — Invalid Token"});
        }

        const findUser = await User.findById(decodedToken.userId).select("-password");

        if (!findUser) {
            response.status(404).json({ message: "User not found" });
        }

        request.user = findUser;
        next();

    } catch(error) {
        console.log("Error in protectRoute middleware", error.message);
        response.status(500).json({ message: "Internal Server Error"});
    }
}
import User from "../models/user.model.js";
import Message from "../models/message.model.js"
import cloudinary from "../lib/cloudinary.js";
import { getReceiverSocketId, io } from "../lib/socket.js";


export const getUsersForSidebar = async (request, response) => {
    try {
        const loggedInUserId = request.user._id;
        const filteredUsers = await User.find({_id: { $ne: loggedInUserId }}).select("-password");

        response.status(200).json(filteredUsers);
    } catch(error) {
        console.log("Error in getUsersForSidebar", error);
        response.status(500).json({ message: "Internal Server Error" });
    }
}

export const getMessages = async (request, response) => {
    try {
        const { id: userToChatWithId } = request.params;
        const myId = request.user._id;

        const messages = await Message.find({
            $or: [
                {senderId: myId, receiverId: userToChatWithId},
                {senderId: userToChatWithId, receiverId: myId},
            ]
        });

        response.status(200).json(messages);
    } catch(error) {
        console.log("Error in getMessages", error);
        response.status(500).json({ message: "Internal Server Error" });
    }
}

export const sendMessage = async (request, response) => {
    try {
        const { text, image } = request.body;
        const { id: receiverId } = request.params;
        const senderId = request.user._id;

        let imageURL;
        if (image) {
            // Uploade base64 image to cloudinary
            const uploadResponse = await cloudinary.uploader.upload(image);
            imageURL = uploadResponse.secure_url;
        }

        const newMessage = Message({
            senderId,
            receiverId,
            text,
            image: imageURL
        });

        await newMessage.save();

        const receiverSocketId = getReceiverSocketId(receiverId);
        if (receiverSocketId) { // if the receiver is online, send the message in real-time
            io.to(receiverSocketId).emit("newMessage", newMessage);
        }

        response.status(201).json(newMessage);

    } catch(error) {
        console.log("Error in sendMessage controller", error);
        response.status(500).json({ message: "Internal Server Error" });
    }
}
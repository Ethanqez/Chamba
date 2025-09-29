import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();
export default async() => {
    try {
        await mongoose.connect("mongodb://localhost:27017/chamba");
        console.log("Database connected");
    } catch (error) {
        console.log("Database connection error");
        console.log(error);
    }
};
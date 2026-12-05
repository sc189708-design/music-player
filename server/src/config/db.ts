import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const connectDb = async (): Promise<void> => {
    try {
        const uri = process.env.Mongo_Uri;
        if (!uri) {
            throw new Error("Mongo_Uri now difined in .env")
        }
        await mongoose.connect(uri);
        console.log("Server is concted")
    } catch (err) {
        console.log("Server have some error", err);
        process.exit(1);
    }
};

export default connectDb;

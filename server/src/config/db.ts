import mongoose from "mongoose";

export const connectDB = async ()=> {
    const mongoUri = process.env.MONGO_URI ;
    if(!mongoUri){
        console.error("Mongo Uri is not defined in enviroment verables");
        process.exit(1);
    }

    try{
        await mongoose.connect(mongoUri);
        console.log('MongoDb connected sucessfully ✅');
    } catch(error){
        console.error('some error in your database config (db.ts):',error);
        process.exit(1);
    }
}
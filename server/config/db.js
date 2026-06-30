import mongoose from "mongoose";
import config from './config.js'

const MONGO_URI = config.MONGO_URI;

const connectDB = async()=>{
    await mongoose.connect(`${MONGO_URI}`);
}

export default connectDB;
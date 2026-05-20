import mongoose from "mongoose";
import config from './Config.js'

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(config.MONGO_URI);
    console.log(`MongoDB Connected Successfully...`);
  } catch (error) {
    console.error("MongoDB connection failed: ", error.message);
    throw error;
  }
};

export default connectDB;
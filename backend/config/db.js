import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const mongo = await mongoose.connect(process.env.MONGO_URL);
    console.log("Database connected successfully : ", mongo.connection.host);
  } catch (error) {
    console.log("Error in Database connection : ", error.message);
    process.exit(1);
  }
};

export default connectDB;

import mongoose from "mongoose";

type connectionObject = {
  isConnected?: number;
};

const connection: connectionObject = {};

async function connectDB(): Promise<void> {
  // 1. Log INSIDE the function to see the value at execution time
  console.log("Attempting connection with URI:", process.env.MONGODB_URI);

  if (connection.isConnected) {
    console.log("Already connected to database");
    return;
  }

  try {
    if (!process.env.MONGODB_URI) {
      throw new Error("MONGODB_URI is not defined in environment variables");
    }

    const db = await mongoose.connect(process.env.MONGODB_URI);

    // 2. Updated to read state safely from the connection instance
    connection.isConnected = db.connections[0].readyState;

    console.log("Database connected successfully");
  } catch (error) {
    console.log("Database connection failed", error);
    // 3. Removed process.exit() so a failed query won't crash your entire website server
    throw error;
  }
}

export default connectDB;

import { MongoClient } from "mongodb";
import { mongoURI, dbName } from "../constant/index.js";

const client = new MongoClient(mongoURI);

let db = "";

export const connectDB = async () => {
  try {
    await client.connect();
    db = client.db(dbName);
    console.log("MongoDB is Connected Successfully");
  } catch (error) {
    console.error("MongoDB Can't Connect:", { error: error.message });
    throw error;
  }
};

export const getDB = () => {
  if (!db) {
    throw new Error("Database is not connected");
  }
  return db;
};

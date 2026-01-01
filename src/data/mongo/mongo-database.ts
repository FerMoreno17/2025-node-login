import mongoose from "mongoose";

interface MongoOptions {
  mongoUrl: string;
  dbName: string;
}

export class MongoDatabase {
  static async connect(options: MongoOptions) {
    const { dbName, mongoUrl } = options;
    try {
      await mongoose.connect(mongoUrl, { dbName });
      return true;
    } catch (error) {
      console.log("Mongo connection error");
      throw error;
    }
  }
}

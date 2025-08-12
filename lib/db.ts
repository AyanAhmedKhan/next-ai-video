import mongoose from "mongoose";    

const MONGODB_URI = process.env.MONGODB_URI!;

if (!MONGODB_URI) {
    throw new Error("Please define the MONGODB_URI environment variable");
}


let cached = global.mongoose; // why cached is used? To prevent multiple connections to the database in development mode
//what is cached? cached is a global variable that stores the connection to the database
// global.mongoose is used to store the connection in the global object so that it can be reused across different files

if (!cached) {
    cached = global.mongoose = { conn: null, promise: null };
}

export async function connectToDatabase() {
    if (cached.conn){
        return cached.conn;
    }

    if (!cached.promise){
        const opts = {
            bufferCommands: true, // Disable mongoose's buffering of commands
            maxPoolSize: 10, // Maintain up to 10 socket connections
        };// why opts is used? To configure the connection options for mongoose and what is opts? opts is an object that contains the options for the connection
        mongoose
        .connect(MONGODB_URI, opts).then(()=>mongoose.connection)
    }

    try{
        cached.conn= await cached.promise;// what is cached.promise? cached.promise is a promise that resolves to the connection to the database
    }
    catch (error) {
      cached.promise = null;// Reset the promise so that it can be retried
      throw error;          // If the connection fails, throw the error to be handled by the caller
    }

    return cached.conn;
}
import mongoose from "mongoose";
type ConnectionObject={
    isConnected?:number
}
const connection:ConnectionObject ={}
async function dbConnect():Promise<void>{
    if(connection.isConnected){
        console.log("Already Connected to Data Base")
        return
    }
    try {
        if (!process.env.MONGODB_URI) {
    throw new Error("MONGODB_URI is not defined");
}
console.log("MongoDB URI:", process.env.MONGODB_URI); // Debug
        const db=await mongoose.connect(process.env.MONGODB_URI||'',{})
        connection.isConnected=db.connections[0].readyState
        console.log("DB Connected  Successfully")
    } catch (error) {
        console.log("Database Connection Failed",error  )
        process.exit(1)
        
    }
}
export default dbConnect
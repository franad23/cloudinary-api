import mongoose from "mongoose";

async function connectDB() {
    try {
        await mongoose.connect(process.env.MONGO_DB);
        console.log('DB Connected')
    } catch (error) {
        console.log('DB Connection failed ${error}')
    }
}

export {
    connectDB
}
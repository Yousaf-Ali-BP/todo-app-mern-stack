import mongoose from 'mongoose';

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL)
        return "MongoDB Connected"
    } catch (error) {
        return error;
    }
}

export default connectDB;
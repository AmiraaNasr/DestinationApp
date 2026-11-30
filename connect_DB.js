const mongoose = require('mongoose');
require('dotenv').config();

const connectDB = async () => {
    try {
        let conn = await mongoose.connect(process.env.MONGO_URI)
        console.log("MongoDB Connected");
    } catch (error) {
        console.error("Error connecting to MongoDB:", error);
    }
};  
module.exports = connectDB;

const mongoose = require('mongoose')
const config = require('./config')



let connectionPromise = null;

const connectDB = async () => {
    if (mongoose.connection.readyState === 1) return;
    if (!connectionPromise) {
        connectionPromise = mongoose
            .connect(config.MONGO_URI, { serverSelectionTimeoutMS: 8000 })
            .then(() => console.log("Database Connected successfully"))
            .catch((error) => {
                connectionPromise = null;
                console.error("Database connection failed:", error.message);
                throw error;
            });
    }
    return connectionPromise;
}

module.exports = connectDB;

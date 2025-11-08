const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const db_url = process.env.MONGODB_URL;

if(!db_url){
    console.error("MONGODB_URL is not defined in environment variables");
    process.exit(1);
}

const connectDB = async () => await  mongoose.connect(db_url, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
}).then(() => {
    console.log("Connected to MongoDB successfully");
}).catch((err) => {
    console.error("Failed to connect to MongoDB", err);
    process.exit(1);
});

module.exports = connectDB;
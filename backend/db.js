const mongoose = require('mongoose');
const mogoURI = "mongodb://localhost:27017/my_db";


const connectToMongoose = async () => {
    try{
        await mongoose.connect(mogoURI);
        console.log("Connect To Mongoose Successfully")
    }catch(error){
        console.log("Error Connecting to Mongoose:", error);
    }
};

module.exports = connectToMongoose;
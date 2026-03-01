const mongoose = require("mongoose");


const mongoURI = "mongodb://localhost:27017/dialoc";


const connectToMongo = async ()=>{
    mongoose.connect(mongoURI,await 
        console.log("Connected to MongoDB")
);
}

module.exports = connectToMongo;




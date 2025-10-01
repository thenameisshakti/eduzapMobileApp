const mongoose = require("mongoose")

const responseSchema = new mongoose.Schema({
    name: {
        type: String,
        require: true,
        trim: true,
        
    },
    phone: {
        type: String,
        require: true,

    },
    title: {
        type: String,
        require: true,
        lowercase: true,
    },
    image: {
        type: String,
    }
},{timestamps: true})

 const Response = mongoose.model("Response", responseSchema)
 module.exports = Response
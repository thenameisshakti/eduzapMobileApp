const mongoose = require("mongoose")

const connectDB = async() => {
    const DB_Name = "Edu_Request"
        try {
            const connecitonInstance = await mongoose.connect(`${process.env.MONGODB_URI}/${DB_Name}`)
            console.log("connnection Instance has been created", connecitonInstance.connection.host)
        } catch(error) {
            console.log("error in creating the instance ", error )
            process.exit(1)
        }
}

module.exports = connectDB
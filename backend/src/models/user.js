const mongoose = require("mongoose")
const getEnv = require("../config.js")
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        require: true,
        trim: true,
        
    },
    password:{
        type: String,
        require: true
    },
    refreshToken: {
        type: String
    }
},{timestamps: true})

userSchema.pre("save", async function(next){
    if (!this.isModified("password")) return next()
    this.password = await bcrypt.hash(this.password,10)
    next()
} )

userSchema.methods.isPasswordcorrect = async function (password) {
    
    return await bcrypt.compare(password,this.password)
 
}
const accessTokenSecret = getEnv("ACCESS_TOKEN_SECRET")
const accessTokenExpiry = getEnv("ACCESS_TOKEN_EXPIRY")
userSchema.methods.generateAccessToken = function(){
    return jwt.sign(
        {
            id: this._id,
            email: this.email,
            username: this.username,
            name: this.name

        },
        accessTokenSecret,
        {
           expiresIn: accessTokenExpiry
        }

    )
}

const refreshTokenSecret = getEnv("REFRESH_TOKEN_SECRET")
const refreshTokenExpiry = getEnv("REFRESH_TOKEN_EXPIRY")
userSchema.methods.generateRefreshToken =  function(){ // refresh token required less information
    return jwt.sign(
        {
            _id: this._id,
            
        },
        refreshTokenSecret,
        { 
            expiresIn: refreshTokenExpiry
        }
         
    )

}

 const User = mongoose.model("User", userSchema)
 module.exports = User
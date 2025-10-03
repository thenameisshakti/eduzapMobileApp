

const User = require("../models/user.js");
const ApiError = require("../utils/ApiError.js");
const ApiResponse = require("../utils/ApiResponse.js");
const asyncHandler = require('../utils/AsyncHandler.js')
const generateTokens = require("../utils/generateTokens.js");



const createUser = asyncHandler(async (req, res) => {
  console.log(req.body);
  const { username, password } = req.body;
  if ([username,password].some((field) => field.trim() === "")) {
    throw new ApiError(400, "all the field are required");
  }

  const existUser = await User.findOne({username})

  if(existUser){
    console.log("user already exist ")
  }

  const user = await User.create({
    username,
    password,
  });


  return res
    .status(200)
    .json(new ApiResponse(200, user , "response created successfully"));
});

const login = asyncHandler(async (req,res) => {
        const {username,password} = req.body
        if(!(username)){
        throw new ApiError(404, "provide the username")
    }

     const user = await User.findOne({username})
    
     if(!user) {
        throw new ApiError(404 , "username is not exist ")
    }

    const isPasswordvalid = await user.isPasswordcorrect(password)

     if (!isPasswordvalid) {
        throw new ApiError(404, "Password is not valid")
    }

    const {accessToken,refreshToken}  = await generateTokens(user._id)

    const loggedInUser = await User.findById(user._id).select( " -password " )

      const options={
        httponly: true,
        secure: true
      }

      return res
      .status(200)
      .cookie("accessToken", accessToken, options)
      .cookie("refreshToken",refreshToken, options)
      .json(new ApiResponse(200,[loggedInUser , accessToken, refreshToken],"logged in SuccessFully"))
    


})

const logout = asyncHandler(async(req,res) => {
  // console.log(req.user)
    
   const user = await User.findByIdAndUpdate(
    req.user._id,
    {
        $unset: {refreshToken: ""}
    },
    {
        new: true
    }
   )

   const options ={
    httpOnly: true,
    secure : true
   }

   return res
   .status(200)
   .clearCookie("accessToken", options)
   .clearCookie("refreshToken",options)
   .json(new ApiResponse(200,{},"user logout successfully"))

    

})



module.exports = {
  createUser,
  login,
  logout
};

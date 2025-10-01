const jwt = require("jsonwebtoken");
const User = require("../models/user.models");
const { ApiError } = require("../utils/ApiError");
const { asyncHandler } = require("../utils/AsyncHandler");

const verifyjwt = asyncHandler(async (req, _, next) => {
  try {
  
    const token =
      req.cookies?.accessToken ||
      req.header("Authorization")?.replace("Bearer ", "");

    if (!token) {
      throw new ApiError(401, "Unauthorized request");
    }

   
    const decodeToken = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
    console.log("decoded token:", decodeToken);

   
    const user = await User.findById(decodeToken?._id).select(
      "-password -refreshToken"
    );

    if (!user) {
      throw new ApiError(401, "Invalid access token");
    }

 
    req.user = user;
    console.log("Auth middleware check passed ✅");

    next();
  } catch (error) {
    console.log("Auth middleware error:", error);
    throw new ApiError(401, "Error in auth middleware");
  }
});

module.exports = verifyjwt;


const Response = require("../models/response.js");
const ApiError = require("../utils/ApiError.js");
const ApiResponse = require("../utils/ApiResponse.js");
const asyncHandler = require("../utils/AsyncHandler.js");
const uploadOnCloudinary = require("../utils/cloudinary.js");
const { io } = require("../../index.js");
<<<<<<< HEAD

=======
>>>>>>> 5b43ff8e1f3546aa054cdbb8884a6136d0f944be
const create = asyncHandler(async (req, res) => {
  console.log(req.body);
  const { name, phone, title } = req.body;
  if ([name, phone, title].some((field) => field.trim() === "")) {
    throw new ApiError(400, "all the field are required");
  }

  const existUser = await Response.findOne({
    name: { $regex: `^${name}$`, $options: "i" },
    phone: phone,
  });

  if (existUser) {
    throw new ApiError("you are already exist in the data base");
  }
  console.log(req.files);
  const imageLocalPath = req.files?.image?.[0]?.path;
  if (!imageLocalPath) {
    console.log("you are moving with images");
  }

  const image = await uploadOnCloudinary(imageLocalPath);

  if (!image) {
    console.log("image is not uploaded on the cloudinary");
  }

  const response = await Response.create({
    name,
    phone,
    title,
    image: image?.url || "",
  });
<<<<<<< HEAD

=======
>>>>>>> 5b43ff8e1f3546aa054cdbb8884a6136d0f944be
  const io = req.app.get("io");
  io.emit("cardAdded", response);

  return res
    .status(200)
    .json(new ApiResponse(200, response, "response created successfully"));
});

const fetchAll = asyncHandler(async (req, res) => {
  const allResponse = await Response.find();

  if (!allResponse) {
    throw new ApiError(400, "unable to fetch all the response");
  }

  return res
    .status(200)
    .json(new ApiResponse(200, allResponse, "here is the result"));
});

const sortedByTitle = asyncHandler(async (req, res) => {
  const result = await Response.find().sort("title");
  console.log(result);

  return res
    .status(200)
    .json(new ApiResponse(200, result, "here is the sorted response "));
});

const searchByText = asyncHandler(async (req, res) => {
  const search = req.params.query;
  console.log(search);

  const keyWord = search.match(/\w+/g) || [];
  console.log(keyWord);

  const result = await Response.find({
    title: { $regex: keyWord.join("|"), $options: "i" },
  }).select("title");

  // console.log(result)

  return res
    .status(200)
    .json(new ApiResponse(200, result, "the result is here"));
});

const deleteRequest = asyncHandler(async (req, res) => {
  const reqId = req.params.id;

  const selected = await Response.findByIdAndDelete(reqId);

  console.log(selected);

<<<<<<< HEAD
  const io = req.app.get("io");

  try {
    io.emit("cardDeleted", selected);
  } catch (error) {
    console.log("Error emitting socket event:", error);
  }
=======
  console.log("here");
  const io = req.app.get("io");
  io.emit("cardDeleted", selected);

  console.log("here");
>>>>>>> 5b43ff8e1f3546aa054cdbb8884a6136d0f944be

  return res
    .status(200)
    .json(new ApiResponse(200, selected, "successfully deleted"));
});

module.exports = {
  create,
  fetchAll,
  sortedByTitle,
  searchByText,
  deleteRequest,
};

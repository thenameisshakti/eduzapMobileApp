const asyncHandler = (responseHandler) => {
    return (req,res,next) => {
        Promise.resolve(responseHandler(req,res,next)).catch((error) => next(error))
    }
}

<<<<<<< HEAD
module.exports = asyncHandler
=======
module.exports =asyncHandler
>>>>>>> 5b43ff8e1f3546aa054cdbb8884a6136d0f944be

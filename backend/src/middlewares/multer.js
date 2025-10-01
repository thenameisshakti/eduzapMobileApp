const multer = require('multer')

const Storage = multer.diskStorage({
    destination:function(req,file,cb) {
        cb(null , "./public/temp")
    },
    filename: function(req,file,cb) {
        cb(null, file.originalname)
    }
})

const upload = multer({storage : Storage})

module.exports = upload
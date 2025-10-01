const Router = require('express')
<<<<<<< HEAD
const { create, fetchAll, sortedByTitle, searchByText, deleteRequest, login } = require('../controllers/response')
=======
const { create, fetchAll, sortedByTitle, searchByText, deleteRequest } = require('../controllers/response')
>>>>>>> 5b43ff8e1f3546aa054cdbb8884a6136d0f944be
const upload = require('../middlewares/multer')

const resRoute = Router()

resRoute.route('/create').post(
    upload.fields(
        [
            {
                name: "image",
                maxCount: 1
            }
        ]
    ),
    create
)
resRoute.route('/').get(fetchAll)
resRoute.route('/sort').get(sortedByTitle)
resRoute.route('/search/:query').get(searchByText)
resRoute.route('/:id').delete(deleteRequest)


module.exports = resRoute
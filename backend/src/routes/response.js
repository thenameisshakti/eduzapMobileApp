const Router = require('express')
const { create, fetchAll, sortedByTitle, searchByText, deleteRequest, login } = require('../controllers/response')
const upload = require('../middlewares/multer')

const resRoute = Router()

resRoute.route('/create').post(
    upload.fields([
        { name: "image", maxCount: 1 }
    ]),
    create
)

resRoute.route('/').get(fetchAll)
resRoute.route('/sort').get(sortedByTitle)
resRoute.route('/search/:query').get(searchByText)
resRoute.route('/:id').delete(deleteRequest)
// optionally add login if you want:
// resRoute.route('/login').post(login)

module.exports = resRoute

const Router = require('express')
const { createUser, login } = require('../controllers/user')

const userRoute = Router() 

userRoute.route('/register').post(createUser)
userRoute.route('/login').post(login)


module.exports = userRoute
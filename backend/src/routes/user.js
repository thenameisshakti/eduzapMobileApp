const Router = require('express')
const { createUser, login, logout } = require('../controllers/user.js')
const verifyjwt = require('../middlewares/auth.js')

const userRoute = Router() 

userRoute.route('/register').post(createUser)
userRoute.route('/login').post(login)
userRoute.route('/logout').post(verifyjwt,logout)


module.exports = userRoute
const express=require('express')
const {userRegister,userLogin}=require('../Controller/authController')

const AuthRoute=express.Router()

AuthRoute.post('/register',userRegister)
AuthRoute.post('/login',userLogin)

module.exports=AuthRoute
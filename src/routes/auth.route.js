const usermodel = require('../models/user.model')
const express = require('express')
const jwt = require('jsonwebtoken')

const {registercontroller,logincontroller} = require('../controller/auth.controller')



const Router = express.Router()


Router.post('/register',registercontroller)
Router.post('/login',logincontroller)

   
module.exports = Router
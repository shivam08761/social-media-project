const express = require('express')
const authmiddleware = require('../middleware/auth.middleware')
const multer = require('multer')
const {createpostcontroller} = require('../controller/post.controller')



const Router = express.Router()

const upload = multer((storage =multer.memoryStorage()))



Router.post('/', authmiddleware,
    upload.single('image')
    ,createpostcontroller,

)




module.exports = Router







const express = require("express")
const authroutes = require('../src/routes/auth.route')
const postroutes = require('../src/routes/post.route')
const cookieParser = require('cookie-parser')




const app = express()

app.use(cookieParser())
app.use(express.json())
app.use('/api/auth',authroutes)
app.use('/api/post',postroutes)


module.exports = app





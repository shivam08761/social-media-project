require('dotenv').config()
const express = require('express')
const app = require('./src/app')
const connectToDB = require('./src/db/db')


connectToDB()


app.listen(3000,()=>{

    console.log("server is running on port on 3000")
})
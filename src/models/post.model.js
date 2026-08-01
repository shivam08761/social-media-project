const mongoose = require('mongoose')

const postschema = mongoose.Schema({
    image:String,
    caption:String,
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"users" 
    }
   
})


const postmodel = mongoose.model('posts',postschema)

module.exports = postmodel
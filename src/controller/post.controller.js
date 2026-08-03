const postmodel = require('../models/post.model')
const generateCaption = require('../service/ai.service')


async function createpostcontroller(req,res){
    const file = req.file
    console.log("file", file)

    const base64Imagefile = new Buffer.from(file.buffer).toString('base64')
     const caption = await generateCaption(base64Imagefile)

    res.json({
        caption: caption
    })
}


module.exports = {
    createpostcontroller
}
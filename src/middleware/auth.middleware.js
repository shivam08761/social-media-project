const usermodel = require('../models/user.model')
const jwt = require('jsonwebtoken')





async function  authmiddleware(req, res, next){
    const token = req.cookies.token

    if(!token){
        return res.status(401).json({
            message:"invalid token  "
        })
    }

    try{
        const decoded = jwt.verify(token,process.env.JWT_SECRET)
        const user = await usermodel.findOne({
            _id: decoded.id
        })
        res.user = user

    next()
    }
    catch(err){
        return res.status(401).json({
            message:"invalid token, please log in again"
        })
    }

    
}


module.exports = authmiddleware
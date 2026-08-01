const usermodel = require('../models/user.model')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcryptjs')

async function registercontroller(req, res){

     const {username,password} = req.body;
    
    
         const userexist = await usermodel.findOne({
            username
          })
    
           if(userexist){
            return res.status(409).json({
                message:"already exist"
            })
          }
    
        const user = await usermodel.create({
            username,
            password:await bcrypt.hash(password, 10)
        })
    
    
        const token = jwt.sign({
          id:user._id
        },process.env.JWT_SECRET)
          
         res.cookie("token",token)
         
    
        return res.status(201).json({
            message:"register successfully"
            
        })
      
    
    }
    


async function logincontroller(req,res){
   const  {username, password } = req.body
   const user = await usermodel.findOne({
    username
   })
   if(!user){
    return res.status(400).json({message:"user is invalid"})
   }
    
    const passwordvalid = await bcrypt.compare(password, user.password);

    if(!passwordvalid){
        return res.status(400).json({
            message:"invalid password"
        })

    }

    const token = jwt.sign({id:user._id},process.env.JWT_SECRET)
    res.cookie("token",token)

    return res.status(200).json({
        message:"logged in successfully",
        user: {
            username:user.username,
            password:user.password
        }
    })

}


module.exports = {
    registercontroller,
    logincontroller
}
const  jwt= require("jsonwebtoken")

const verifJwt=(req,res,next)=>{
    const authHeader=req.headers.authorization||req.headers.Authorization
    console.log("mmmmmmmmm");
    if(!authHeader?.startsWith("Bearer ")){
        return res.status(401).json({message:"Unauhorized3"})
    }
 
    const token=authHeader.split(" ")[1]
    jwt.verify(
        token,
        process.env.ACCESS_TOKEN_SECRET,
        (err,decode)=>{
            if(err) return res.status(401).json({message:"Forbidden"})
            req.user=decode
             next()

        }
    )
}
module.exports=verifJwt

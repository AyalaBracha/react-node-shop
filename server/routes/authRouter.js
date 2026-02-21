const express=require("express")
// const verifJwt=require("../middelware/authmiddelware")
const router=express.Router()
const authController=require("../controllers/authCtroller")
// router.use(verifJwt)

router.post("/register",authController.register)
router.post("/login",authController.login)
module.exports=router
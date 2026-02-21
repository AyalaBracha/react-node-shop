const express=require("express")
const router=express.Router()
const basketController=require("../controllers/basketCtroller")
 const verifJwt=require("../middelware/authmiddelware")
 router.use(verifJwt)
router.post("/buy",basketController.addtobasket)
router.delete("/delete/:id",basketController.deletProd)
router.get("/get",basketController.getbasket)
module.exports=router
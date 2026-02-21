const express=require("express")
const router=express.Router()
const productController=require("../controllers/productCtroller")
const verifJwt=require("../middelware/authmiddelware")
router.get("/get",productController.getProd)
router.get("/get/:code",productController.getById)
router.use(verifJwt)
router.post("/create",productController.createProd)
router.put("/update/:code",productController.updateProd)
router.delete("/delete/:id",productController.deletProd)

module.exports=router
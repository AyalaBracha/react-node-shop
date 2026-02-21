const basketmodel = require("../models/basketmodel");
const product = require("../models/basketmodel")

const addtobasket = async (req, res) => {
    const { productId } = req.body;
    if ( !productId)
    return res.status(400).json({ message: "all filed are required" })
    const prod=product.create({userId:req.user._id, productId:productId} )
    res.json("product addtobasket sucsses")
    console.log(prod);
}
const getbasket = async (req, res) => {
    console.log("lll");
    const basket = await product.find({userId: req.user._id }).populate('productId')
    res.json(basket)
    console.log(basket);
}
const deletProd = async (req, res) => {
    console.log("ooo");
    const { id } = req.params;//id of basket

    const p = await product.findById(id)
    if (!p)//
    {
        return res.status(401).json({ message: "prouduct is not find" })
    }
    await p.deleteOne()
    res.json("delete sucsses")
}

module.exports = { addtobasket, getbasket, deletProd }
// 
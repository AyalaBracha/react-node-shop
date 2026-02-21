const product = require("../models/productmodel")
const basket=require("../models/basketmodel")
const createProd = async (req, res) => {
    const { code, name, price, size, image } = req.body;
    if (!code || !name|| !price || !image || !size)
        return res.status(400).json({ message: "all filed are required" })
    const duplicate = await product.findOne({ code: code }).lean()
    if (duplicate)
        return res.status(409).json({ message: "duplicate product" })
    product.create({ code, name, price, size, image })
    res.json("New product create")
}

const updateProd = async (req, res) => {
    const { code } = req.params
    const { name, price, size, image } = req.body;
    const pro = await product.findOne({ code: code })
    pro.name = name
    pro.price = price
    pro.size = size
    pro.image = image
     await pro.save(pro)
    res.json("update")

}
const getProd = async (req, res) => {
    const prod = await product.find()
    res.json(prod)
}
const deletProd = async (req, res) => {
    const {id} = req.params;
    const pro = await product.findById({_id:id})
     await pro.deleteOne()
     const del = await basket.deleteMany({productId:id})
    res.json("delete")
}
const getById = async (req, res) => {
    const { code } = req.params
    
    const pro = await product.findOne({ code: code })
    res.json(pro)
}





module.exports = { createProd, updateProd, getProd, deletProd, getById }
const mongoose=require("mongoose")
const schemaProduct=new mongoose.Schema({
code:{
    type:String,
    required:true,
    unique:true,
    trim:true
},
name:{
    type:String,
    require:true
},
price:{
    type:Number,
    require:true

},
size:{
    type:String,
    require:true
},
image:{
    type:String,
    require:true
}
},
{
    timestamps:true
})
module.exports=mongoose.model("Product",schemaProduct)
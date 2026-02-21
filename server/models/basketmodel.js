const mongoose=require("mongoose")
const schemabasket=new mongoose.Schema({
userId:{
    required:true,
    type:mongoose.Schema.Types.ObjectId,
    ref:"User", 
},
productId:{
    required:true,
    type:mongoose.Schema.Types.ObjectId,
    ref:"Product", 
}
},{timestamps:true})
module.exports=mongoose.model("Basket",schemabasket)
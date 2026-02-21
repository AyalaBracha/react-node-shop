require("dotenv").config()
const express=require ("express")
const mongoose=require("mongoose")
const cors=require("cors")
const corsOptions=require("./config/corsOptions")
const connectDB = require("./config/dbConn")

const PORT=process.env.PORT || 9865
const app=express()
connectDB()
app.use(cors(corsOptions))
app.use(express.json())
app.use(express.static("public"))
app.use("/api/auth",require("./routes/authRouter"))
app.use("/api/product",require("./routes/productRouter"))
app.use("/api/bosket",require("./routes/basketRouter"))

mongoose.connection.once("open",()=>{
    console.log("connected to MongoDB")
    app.listen(PORT,()=>{
        console.log(`server runing on port ${PORT}😂🤣😍😜`);
    })
})


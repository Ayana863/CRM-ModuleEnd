require('dotenv').config()
const connectDB=require('./DB/Connection')
const express=require('express')
const AuthRoute=require('./Routes/authRouter')
const customerRouter=require("./Routes/customerRouter")
const caseRouter=require('./Routes/caseRouter')


const app= express()
app.use(express.json())

app.use("/",AuthRoute)
app.use("/customers", customerRouter)
app.use("/cases",caseRouter)


connectDB()
app.listen(3000,()=>{
    console.log("server started...");
    
})
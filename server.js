import dotenv from "dotenv"
import app from "./src/app.js";
import connectToDb from "./src/config/database.js";
dotenv.config()



async function startServer(){
    await connectToDb()
    
app.listen(process.env.PORT , ()=>{
    console.log(`server started successfully on port ${process.env.PORT}`)
})
}

startServer()
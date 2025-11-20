import express from "express";
import dotenv from "dotenv";
dotenv.config();
const app = express();
app.use(express.json());      // add this line on top of the code to get input from the user
const PORT = process.env.PORT;


app.post("/request",(req,res)=>{
    try {
        let userInput = req.body   // use this req code to take input from user 
        console.log(userInput);
        res.status(200).json({msg:"registration successful"});
        
    } catch (error) {
        console.log(error);
        res.status(500).json({msg : error})
    }
})
app.listen(PORT,()=>{
    console.log(`server running  http://localhost:${PORT}/register`);
})
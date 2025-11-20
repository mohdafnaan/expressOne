import express from "express";
import dotenv from "dotenv";
dotenv.config();
const app = express();
app.use(express.json())
const PORT = process.env.PORT;


app.post("/login",(req,res)=>{
    try {
        let userDetails = req.body;
        console.log(userDetails);

        res.status(200).json({msg : "login successful"})

    
    } catch (error) {
        console.log(error);
        res.status(500).json({msg : error})
    }
})

app.listen(PORT,()=>{
    console.log(`server started  http://localhost:${5000}/login`);
})
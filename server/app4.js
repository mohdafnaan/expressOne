import express from "express";
import dotenv from "dotenv";
dotenv.config();
const app = express();
app.use(express.json());
const PORT = process.env.PORT;

app.post("/login",(req,res)=>{
    try {
        let userDetails = req.body;
        let userEmail = userDetails.email;
        let UserPasword = userDetails.pass;

        console.log(userDetails);
        console.log(userEmail);
        console.log(UserPasword);


        if(UserPasword.length < 3){
            console.log("test");
            return res.status(405).json({msg : "password is to short"})

        }

        res.status(200).json({msg : `your email is ${userEmail} and your password is ${UserPasword} login successful`})



    } catch (error) {
        console.log(error);
        res.status(500).json({msg : error})
    }
})
app.listen(PORT,()=>{
    console.log(`server started   http://localhost:${PORT}/login`);
})
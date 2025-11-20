import express from "express";
import dotenv from "dotenv";
dotenv.config(); // load files from .env

const app = express();
const port = process.env.PORT;

/* HTTP METHODS
 GET ==> it fetches all the data 
 post ==> it creates the new data
 put == it updates the exiting data

note : your browser works only on GET methods : crome, EDGE, brave, fox, comet

 TO learn all the https methods 
 there is a tool/platform name as POSTMAN
 in POSTMAN you can try all http methods
 
 my service is to fetch all the data
 now every service after http method

 
 
 
 
 */

 app.get("/",(req,res)=>{
    try {
        let a = 10;
        console.log(a);
        res.status(200).json({msg : "hello"});


        
    } catch (error) {
        console.log(error);
        res.status(500).json({msg : error})
    }
 })

 app.get("/hello",(req,res)=>{
    try {
        let b = 20;
        console.log(b);
        res.status(200).json({msg : "hello this is cfi class"})
        
    } catch (error) {
        console.log(error);
        res.status(500).json({msg : error})
    }
 })

 app.listen(port,()=>{
    console.log(`bhai server shuru hogya http://localhost:${port}`);
 })
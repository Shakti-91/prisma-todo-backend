import express from 'express'
import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'
import { use } from 'react';
dotenv.config();
const app=express();

app.use(express.json());

app.post("/todo/signup",(req,res)=>{
   const username =req.body.username;
   const password=req.body.password;
   
   if(!username || !password){
    res.status(401).json({message:"input can not be emty"})
   }


})

app.post("/todo/signin",(req,res)=>{

})

app.get("/todo/content",(req,res)=>{

})

app.delete("/todo/delete",(req,res)=>{

})



app.listen(process.env.PORT);
import { useState } from "react";

const [fname,setfname]=useState("");
const [mname,setmname]=useState("");

const sendData=async (e)=>{
    try{
        if(!fname||!mname){
            alert("enter all fields");
            return;
        }
        const {sendData}=await axios.post(
            "            ",
            {
                fname,
                mname
            },{
                withCredentials:"true",
                headers:{"Content-Type":"application/json"},
            }
        )
        alert("data stored succesfully")
        setfname("");
        setmname("");
    }
    catch(error){
        alert("error")
    }
}
const cors=require('cors');
app.use(cors({
    origin:"      ",
    methods:['Get','POST'],
    Credentials:"true"
}))

const cors=require('cors');
app.use(cors({
    origine:"   ",
    methods:["GET","POST"],
    Credentials:"true"
}));
const express=require('express');
const mongoose=require('mongoose');
const cors=require('cors');
const app=express();
app.use (express.json());
const PORT =8000;

app.use(cors({
    origin:"   ",
    methods:["GET","POST"],
    Credentials:true
}))
mongoose.connect('     ')
.then(()=>{
    console.log("connected");
})
.catch(()=>{
    console.log("error")
})

const mySchema =new mongoose.Schema({
    fname:String,
    mname:String,
    lname:String
})
const newModel=mongoose.myModel('details',model);
app.post('/addStudent',async(req,res)=>{
    const {fname,mname,lname}=req.body;
    try{
    const newModel=new myModel({fname,mname,lname});
    const saveModel=await newModel.save();
    res.status(200).json(saveModel);
    }catch(error){
        res.status(400).json(error);
    }
})
app.get('/getAllStudent',async(req,res)=>{
    try{
        const data=await myModel.find();
        res.status(200).json(data);
    }catch(error){
        res.status(400).json("error")
    }
})

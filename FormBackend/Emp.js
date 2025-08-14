const express=require('express');
const mongoose=require('mongoose');
const app=express();
const cors=require('cors');
app.use(express.json());
app.use(cors({
     origin: "http://localhost:5173",
     methods:["GET","POST","PUT","DELETE"],
     credentials:true
}))
 mongoose.connect=('mongodb://localhost:27017/mern')

.then(()=>{
    console.log('Connected to Database')
})
.catch(()=>{
    console.log('error')
})

const mySchema=new mongoose.mySchema({
    EmpId:Number,
    EmpName:String,
    EmpEmail:String,
    EmpPass:String
})
const myModel=new mongoose.myModel('employees',mySchema);

app.post('/addEmp',async(req,res)=>{
    const{EmpId,EmpName,EmpEmail,EmpPass}=req.body;
    try{
        const newModel=mongoose.myModel({EmpId,EmpName,EmpEmail,EmpPass});
        const saveModel=await mongoose.newModel.save();
        res.status(200).json(saveModel);
    }
    catch{
        res.status(400).json('Employee details not added');
    }
})
app.get('/getAllEmp',async(req,res)=>{
    try{
        const data=await mongoose.myModel.find();
        res.status(200).json(data);
    }
    catch{
        res.status(400).json('Employee details not fetched');
    }
})

// app.put('/updateEmp/:EmpName',async(req,res)=>{
//     const{Empname}=req.body;
//     try{
//     const data=await mongoose.updateOne({EmpName:req,params:EmpName }($set {Empname}));
//     res.status(200).json(data);
//     }
//     catch{
//         res.status(400).json('Employee details not Updated')
//     }
// })

app.delete('/deleteEmp/:EmpName',async(req,res)=>{
    try{
        const data =await mongoose.deleteOne({EmpName:req,params:EmpName});
        res.status(200).json('Employee details deleted ')
    }
    catch{
        res.status(400).json('Employee not details deleted ')
    }
})
app.get('/getEmpbyName/:EmpName',async(req,res)=>{
    
    try{
        const data=await mongoose.myModel.find({EmpName});
        res.status(200).json(data);

    }catch{
        res.status(400).json('Employee not fetched')
    }
})
app.listen(PORT , () => console.log(`server is running on port :  ${PORT}`))


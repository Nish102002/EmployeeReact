const express=require('express');
const mongoose=require('mongoose');
const cors=require('cors');
const app=express();
app.use(express.json());
const PORT=8000;

app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET", "POST"],
  credentials: true
}));

mongoose.connect('mongodb://localhost:27017/mern')
.then(()=>{
    console.log('database connected')
})
.catch(()=>{
    console.log('error connecting to database')
})

const mySchema= new mongoose.Schema({
    firstname:String,
    middlename:String,
    lastname:String,
    age:Number,
    mobile:Number
}
);

const myModel=mongoose.model('details',mySchema);

app.post('/addInfo',async(req,res)=>{
    const {firstname,middlename,lastname,age,mobile}= req.body;
    try{
        const newModel=new myModel({firstname,middlename,lastname,age,mobile});
        const saveModel=await newModel.save();
        res.status(200).json(saveModel);
    }
    catch(error){
        res.status(400).json("data not saved");
    }
})
app.get('/getInfo', async(req,res) =>{
    try {
        const data = await myModel.find();
        res.status(200).json(data);
    } catch (error) {
        res.status(400).json("cannot get data")
    }

})
app.listen(PORT , () => console.log(`server is running on port :  ${PORT}`))


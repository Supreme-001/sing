const express = require('express');
const ejs = require('ejs');
const app = express();
const dotenv = require('dotenv');
const cors = require("cors")
const path = require('path');
const mongoose=require('mongoose');
const { type } = require('os');
dotenv.config();
app.set("view engine","ejs");
app.use(express.urlencoded({extended:true}))
app.use(express.json())
app.use(cors())

const UserRouter=require("./routes/user.routes");
const connectDB = require('./database/connectDB');
app.use("/api/v1",UserRouter)

const URI=process.env.DB_URI
mongoose.connect(URI)
.then(()=>{
  console.log("Database connected successfully");
  
})
.catch((err)=>{
  console.log("error connecting to database",err);
  
})



//creating a request,syntax 
//app.get(path,callback)
app.get("/",(request,response)=>{
    response.send("Application working fine");
})

app.get("/student",(req,res)=>{
    let studentObj={
        fullname:"lagbaja something",
        complexion:"Dark",
        age:16,
        height:"6ft"
    }
    res.send(studentObj)
})
const students=[{
      
        fullname:"lagbaja something",
        complexion:"Dark",
        age:16,
        height:"6ft"
    },
  {
      
        fullname:"tony adams",
        complexion:"white",
        age:36,
        height:"190cm"
    },
  
   {
      
        fullname:"zanetti",
        complexion:"light",
        age:28,
        height:"180cm"
    },
   {
      
        fullname:"beletti",
        complexion:"light",
        age:29,
        height:"179cm"
    },
   {
      
        fullname:"de gea",
        complexion:"Dark",
        age:36,
        height:"192cm"
    },
   {
      
        fullname:"timber",
        complexion:"Dark",
        age:26,
        height:"6ft"
    },
   {
      
        fullname:"xabi alonso",
        complexion:"light",
        age:28,
        height:"6ft"
    },
   {
      
        fullname:"auba",
        complexion:"Dark",
        age:36,
        height:"6ft"
    },
   {
      
        fullname:"cris ronaldo 🐕",
        complexion:"light",
        age:41,
        height:"187cm"
    },
   {
      
        fullname:"lionel messi 🐐",
        complexion:"Dark",
        age:16,
        height:"6ft"
    },    ]

    app.get("/students",(req,res)=>{
        res.send(students)
    })
   


app.get("/file",(req,res)=>{
  console.log("something");
  console.log(__dirname);
  let dir=path.join(__dirname,"/index.html");
  res.sendFile(dir);

})

app.get("/image",(req,res)=>{
  console.log("something");
  console.log(__dirname);
  let dir=path.join(__dirname,"/image.jpg");
  res.sendFile(dir);})


  app.get("/indexejs",(req,res)=>{
    let gender="female";
  res.render("index",{gender})
  

}) 
app.get("/allStudents",(req,res)=>{
  res.render("allStudents",{students})
})

app.get("/addStudent",(req,res)=>{
  res.render("addStudent")
})


app.post("/addStudent",(req,res)=>{
  console.log("i am working");
  students.push(req.body)
  res.render("allStudent",{students})
  
  
})
app.get("/editStudent/:id", (req,res)=>{
  const {id}=req.params
  res.render("editStudents")
})

app.post("/editStudent/:id",(req,res)=>{
  const {id}=req.params
  students.splice(id,1,req.body)
  res.render("editStudents",{students})
})


app.post("/register",async (req,res)=>{
  const {firstname,lastname,email,password}=req.body
  try {
    const user =await UserModel.create(req.body);
    res.status(201).send({
      message:"Account registered successfully",
      data:{
        firstname,
        lastname,
        email
      }
    })
  } catch (error) {
    console.log(error);
    res.status(400).send({
      message:"Account creation failed",
      error: error.message
    })
    
  }
})

//creation of server
//app.listen(port,callback)
app.listen(process.env.PORT,(err)=>{
  if(err){
    console.log("cannot start the server");
    
  }else{
    console.log(`server is running on port ${process.env.PORT}`);
    
  }
})

module.exports= async (req,res)=>{
await connectDB()
return app(req,res)
}
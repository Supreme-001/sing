const express = require('express');
const app = express();
const dotenv = require('dotenv');
dotenv.config();



//creating a request,syntax 
//app.get(path,callback)
app.get("/",(request,response)=>{
    response.send("Application working fine");
})

app.get("/students",(req,res)=>{
    let studentObj=[{
      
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
   
     
    res.send(studentObj)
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
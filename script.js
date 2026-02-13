const express=require("express")

const mongose=require("mongose")
const app=express();
app.use(express.json())


mongose.connect("mongodb://localhost:27017/expressDB")
.then(()=>console.log("Mongodb connected"))
.catch(err=>console.log(err))


const user=mongose.model("user",userScheme)

app.get("/",async(req,res)=>
{
    const users=await user.find()
    res.json(users)
    res.send("Server is running successfully")
})


app.get("/TechRedy",(req,res)=>
{
    res.send("Server is on TechRedy")
})
app.listen(5000,()=>
{
    console.log(` server on running port .https://localhost:5000`);
})
app.get("/Students",(req,res)=>
{
    res.send("Server is sending data")
})

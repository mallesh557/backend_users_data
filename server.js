const express =require("express")
const sqlite3=require("sqlite3").verbose()
const cors=require("cors")
require("dotenv").config();
const app=express()
app.use(cors())
app.use(express.json())

const db=new sqlite3.Database("mydatabase.db",(err)=>{
    if(err){
        console.log("connected failed")
    }
    else{
        console.log("connected to database")
    }
})
//create table
db.run(`create table if not exists users(id 
    integer primary key autoincrement,
    name text,
    email text,
    imageurl text)`)


app.post("/users",(req,resp)=>{
    const {name,email,imageurl}=req.body 
    db.run(`insert into users(name,email,imageurl)values(
        "${name}","${email}","${imageurl}")`,function(err){
            if(err){
                resp.status(500).json({error:"Failed to create user"})
            }
            else{
                resp.json({id:this.lastID})
            }
        })
})
app.get("/users",(req,resp)=>{
    sql=`select * from users`
    db.all(sql,(err,rows)=>{
        if(err){
            resp.status(500).json({error:"Failed to fetch users"})
        }
        else{
            resp.json(rows)
        }   
    })
})

const PORT = process.env.PORT || 5000;
app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`)
    
})
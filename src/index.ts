import { PrismaClient } from "@prisma/client/extension";
import express from "express"

const prismaClient = new PrismaClient();


const app = express();

app.get('/',async (req,res)=>{
    const data = await prismaClient.user.findMany();
    res.json({
        data
    })
})



app.post("/", async(req,res)=>{

        const user = await prismaClient.user.create({
            data:{
                username: Math.random().toString(),
                password: Math.random().toString()
            }
        })    
        res.json({
            "Message": " User created",
            user
        })
})


app.listen(3000);
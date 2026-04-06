import express from 'express';
import cors from 'cors'
import axios from 'axios';
import dotenv from 'dotenv';
import connect from './config/db.js';
import userRoutes from './routes/UserRoutes.js';
import coffeeRoutes from './routes/CoffeeRoutes.js';
dotenv.config();

const app= express();
connect();
app.use(cors())
app.use(express.json())
app.use("/api/users",userRoutes);
app.use("/api/coffees",coffeeRoutes);

 



app.listen(3000,()=>{
    console.log("server created");
 });


 
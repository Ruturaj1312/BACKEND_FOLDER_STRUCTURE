// import fs from "fs";

// import { sendMail } from "./src/utils/sendMail.js";

// fs.writeFile("demo.txt", "Hello Node","utf-8" (err) => {
//   if (err) console.log(err);
//   else console.log("File created");
// });

// sendMail();

// const {a,b} = require('./server')
// console.log(a)
// console.log(b)

// import {a} from './server.js'

// console.log(a)
// console.log(b)

// import fs, { stat } from 'fs';
// const fs = require('fs');
// const data = {  name:"anant",
//     age:23,
//     salary:5000,
//   }

// fs.writeFile('./controllers/userData.json', JSON.stringify(data), "utf-8" , (err)=>{
//     if(err){
//        return console.log(err)
//     }
//         console.log("data written sucessfully")

// })

// import fs from 'fs';

// fs.readFile('./public/assets/newFile.js', "utf-8", (err,data)=>{
//     if(err){
//         console.log(err)
//     }
//     else{
//         console.log(data)
//     }
// })

// fs.appendFile('./public/assvhchfcfyets/newFile.js', "hello duniya" , (err)=>{
//     if(err){
//         console.log(err)
//         return
//     }
//     console.log("data written sucessfully")

// })

// fs.unlink('./controllers/userData.json', (err)=>{
//     if(err){
//        return console.log(err)
//     }
//     console.log("file deleted done")
// })

// fs.stat('./public/assets/newFile.js', (err, file)=>{
//     if(err){
//        return console.log(err)
//     }
//     console.log(file.size)
//     console.log(file)
// })

import express from "express";

const app = express();

app.get("/", (req, res) => {
    res.send("Hello from backend 🍙🍘🍘🦪🥟🥗🥗🥗")
});

app.get("/get_data", (req, res) => {
  res.send("Hello from express server 🌮🥠🧇🍳🍳🥙🥗🥗🥗🧀");
});

app.get("/product_data", (req, res) => {
  res.send("Here we will get the product data from backend 🍞🧈🧈🥞🥞🥞🧇🧇");
});

app.listen(7000, (err) => {
  if (err) {
    console.log("getting error while try to strart server", err);
  } else {
    console.log("Server running on http://localhost:7000");
  }
});

// import express from "express";

// const app = express();

// app.use(express.json());

// export default app;

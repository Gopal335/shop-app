const express=require("express");
const app=express();
const connectDB=require("./config/db");
// const cors=require("cors");
const path=require("path");

const route=require("./routes/product");
// app.use(cors()); 

// app.use(express.static('dist'))

const dotenv=require("dotenv");
dotenv.config();

let port=process.env.port || 5000;

app.use(express.json());

app.use("/api/products",route);

if (process.env.NODE_ENV === "production"){
    app.use(express.static(path.join(__dirname, "../frontend/dist")));
    app.get(/.*/, (req,res) =>{
        res.sendFile(path.resolve(__dirname, "../frontend", "dist", "index.html"));
    })
}

// app.get("/",(req,res)=>{
//     console.log("your server is restarted");
//     res.send("Server ReStarted");
// });

app.listen(port,()=>{
   connectDB();
    console.log(`Server is listening to port ${port}`);
});






 // "test": "echo \"Error: no test specified\" && exit 1"




















































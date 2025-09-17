const mongoose=require("mongoose");



const connectDB=async ()=>{
    try{
        console.log("database connected");
        const conn=await mongoose.connect(process.env.MONGO_URL);
        console.log("database connected 2");
       
    }
    catch(err){
        console.log(`error occured ${err.message}`);
    }
};

module.exports=connectDB;
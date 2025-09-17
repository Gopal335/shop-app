const express=require("express");
const router=express.Router();
const Product=require("../models/productSchema");
const mongoose=require("mongoose");

const {getProduct, addProduct, updateProduct, deleteProduct}=require("../controllers/productController");


router.post("/addProduct",addProduct);

router.delete("/deleteProduct/:id",deleteProduct);

router.get("/",getProduct);


router.put("/updateProduct/:id",updateProduct);

module.exports=router;
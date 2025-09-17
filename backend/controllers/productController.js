const Product=require("../models/productSchema");



exports.getProduct=async(req,res)=>{
    try{const products=await Product.find({});
    res.status(200).json({success: true, data: products, message: "all products"});
}
    catch(err){
        res.status(500).json({success: false, message: "server error"});
    }
};






exports.addProduct=async(req,res)=>{
    const product=req.body;

    if(!product.name || !product.price || !product.image){
      return  res.status(400).json({
            success: false,
            message: "Please Provide all details"
        })
    };

    const newProduct=new Product(product);

    try{
        await newProduct.save();
        console.log("data inserted");
        res.status(201)
        .json({
            success: true,
            message: "Product Added",
            data: newProduct
        })
    }
    catch(err){
        console.log("Error in Create Product:", err.message);
        res.status(500)
        .json({
            success: false,
            message: "Server Error"
        })
    };

}





exports.updateProduct=async(req,res)=>{
    const {id}=req.params;
    const product=req.body;
    
    try{
        const updatedProduct=await Product.findByIdAndUpdate(id, product, {new: true});
        res.status(200).json({
        success: true,
        data: updatedProduct,
        message: "product updated"
    })
}catch(err){
    res.status(500).json({
        success: false,
        message: "product not found"
    })
}

}




exports.deleteProduct=async(req,res)=>{
    const {id}=req.params;

    try{
        await Product.findByIdAndDelete(id);
        res.status(200).json({
            success: true,
            message: "product deleted"
        })
    }catch{
        res.status(400).json({
            success: false,
            message: "Product not found"
        })
    }
}










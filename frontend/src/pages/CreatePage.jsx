import { Button, useToast } from '@chakra-ui/react';
import React from 'react'
import {useState} from 'react'
import { useProductStore } from '../store/createProduct';



const CreatePage = () => {

  // return(
  //   <div> Create PAGE</div>
  // )
  const [newProduct, setNewProduct] = useState({
    name: "",
    price: "",
    image: ""
  });

  const toast=useToast();

  const { createProduct } = useProductStore();

  const handelAddProduct= async()=>{
    const { success,message } =await createProduct(newProduct);
    console.log(newProduct);
    if(!success){
      toast({
        title:"error",
        description: message,
        status: "error",
        isClosable: true
      })
    }else{
      toast({
        title:"Success",
        description: message,
        status: "success",
        isClosable: true
      })
        
    }
    setNewProduct({name:"", price:"", image:""});
  };
  
  return (
    <div>
      <h1 textAlign="center">Create New Product</h1>
      <br></br>
      <input placeholder='name' name='name' value={newProduct.name} 
      onChange={(e) =>setNewProduct({...newProduct, name: e.target.value})}>
        </input>
      <br></br>
      <input placeholder='price' name='price' value={newProduct.price}
      onChange={(e) =>{
       setNewProduct({ ...newProduct, price: e.target.value
      })}}>

      </input>
      <br></br>
      <input placeholder='img link' name='image' value={newProduct.image}
      onChange={(e)=>setNewProduct({...newProduct, image: e.target.value})}>

      </input>
      <br></br>
      <Button onClick={handelAddProduct}>
        Add Product
        </Button>
    </div>
  )

}
export default CreatePage
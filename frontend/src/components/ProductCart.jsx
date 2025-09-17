import React from 'react'
import { Box,HStack,IconButton,Image,Heading, Text, useToast, useDisclosure, ModalOverlay, ModalContent, ModalHeader, ModalCloseButton, ModalBody, VStack, Button} from '@chakra-ui/react'
import {EditIcon, DeleteIcon} from '@chakra-ui/icons'
import { useProductStore } from '../store/createProduct'
import { Modal, Input, ModalFooter } from '@chakra-ui/react'
import { useState } from 'react'
import { FaRupeeSign } from "react-icons/fa";

const ProductCart = ({product}) => {

    const [updatedProduct, setUpdatedProduct] = useState(product);
    const { onOpen, isOpen, onClose} = useDisclosure();
    const {deleteProduct} = useProductStore()
    const toast = useToast()
    const handleDeleteProduct= async(pid)=>{
        const {success,message} = await deleteProduct(pid)
        if(!success){
            toast({
                title: 'Error',
                description: message,
                status: 'Error',
                duraion: 3000,
                isClosable: true,
            })
        }
        else{
            toast({
                title: 'success',
                description: message,
                status: 'success',
                duration: 3000,
                isClosable: true,
            })
        }
    }
    const {updateProduct} =useProductStore();
    const handleUpdateProduct = async(pid, updatedProduct)=>{
       const {success, message}=await updateProduct(pid, updatedProduct);
       onClose();
       if(!success){
        toast({
            title: "Error",
            description: message,
            status: "error",
            duration: 3000,
            isClosable: true,
        });
       }
       else{
        toast({
        title: "success",
        description: "Product updated successfully",
        status:"success",
        duration: 3000,
        isClosable: true,
        })
       }
    }
  return (
    <Box
    shadow='lg'
    rounded={'lg'}
    overflow={'hidden'}
    transition='all 0.3s'
    _hover={({
        transform: "translateY(-5px)", shadow: "xl"
    })}
   >
        <Image src={product.image} alt={product.name} h={48} w='full' objectFit='cover' />

        <Box p={4}>
            <Heading as='h3' size='md' mb={2}>
                {product.name}
            </Heading>

            <Text fontWeight='bold' fontSize='xl' color="blue" mb={4}>
              <HStack> <FaRupeeSign size={15} />  <span> {product.price}</span>  </HStack>
            </Text>

            <HStack spacing={2}>
                <IconButton icon={<EditIcon />} onClick={onOpen} colorScheme='blue' />
            <IconButton icon={<DeleteIcon />} onClick={()=> handleDeleteProduct(product._id)} colorScheme='red' />
            </HStack>
        </Box>

        <Modal isOpen={isOpen} onClose={onClose}>
            <ModalOverlay />

            <ModalContent>
                <ModalHeader >Update Product</ModalHeader>
                <ModalCloseButton />
                <ModalBody>
                    <VStack spacing={4}>
                        <Input placeholder="Product name" name='name'
                        value={updatedProduct.name} 
                        onChange={(e) => setUpdatedProduct({...updatedProduct, name: e.target.value})}/>
                        <Input placeholder="Price" name='price' 
                        value={updatedProduct.price}
                        onChange={(e) => setUpdatedProduct({...updatedProduct, price: e.target.value})}/>
                        <Input placeholder="Image URL" name='image' 
                        value={updatedProduct.image}
                        onChange={(e) => setUpdatedProduct({...updatedProduct, image: e.target.value})}/>

                    </VStack>
                </ModalBody>

                <ModalFooter>
                    <Button colorScheme='blue' mr={3}
                    onClick={()=>handleUpdateProduct(product._id, updatedProduct)}>
                        Update
                    </Button>
                    <Button varient='ghost' onClick={onClose}>
                        Cancle
                    </Button>
                </ModalFooter>

            </ModalContent>

        </Modal>
         </Box>
  )
}

export default ProductCart
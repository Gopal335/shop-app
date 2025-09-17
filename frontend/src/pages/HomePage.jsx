import { Container, LightMode, SimpleGrid, VStack } from '@chakra-ui/react'
import React from 'react'
import { Text } from '@chakra-ui/react'
import { Link } from 'react-router-dom'
import { useProductStore } from '../store/createProduct'
import { useEffect } from 'react'
import ProductCart from '../components/ProductCart'

const HomePage = () => {

    const {fetchProducts, products} = useProductStore();

    useEffect(() =>{
      fetchProducts();
    }, [fetchProducts]);
    console.log("products", products);
    
  return (
    <Container maxW="1140px" py="12">
      <VStack spacing={8}>
        <Text
          bgGradient={'linear(to-r, cyan.400, blue.500)'}
          bgClip='text'
          fontSize={{base: "22px", sm: "28px"}}
          fontWeight={'bold'}
          textTransform={'uppercase'}
         
          textAlign={'center'}
        >
            Current products
        </Text>
        <br></br>
        <SimpleGrid
          columns={{
            base:1,
            md: 2,
            lg: 3
          }}
          spacing={10}
          w={"full"}
          >
              {products.map((product)=>(
                <ProductCart key={product._id} product={product}/>
              ))}
          </SimpleGrid>
          {products.length === 0 && (<Text fontSize={"x1"} textAlign={"center"} fontWeight={"bold"} color="gray.500">
          no Product Found 
          <br></br>
          <Link to={"/create"}>
          create a product
          </Link>
        </Text>)
}
        
      </VStack>
      </Container>
  )
}

export default HomePage
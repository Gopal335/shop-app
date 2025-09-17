import { Container } from '@chakra-ui/react'
import React from 'react'
import { CiSquarePlus } from "react-icons/ci";
import { FaShoppingCart } from "react-icons/fa";
import { Flex, Text, HStack, Button, useColorMode } from '@chakra-ui/react'
import { Link } from 'react-router-dom'
import { Box } from "@chakra-ui/react"
import {IoMoon} from "react-icons/io5";
import {LuSun} from "react-icons/lu";

const Navbar = () => {
  const { colorMode, toggleColorMode}= useColorMode();
  return (
   <Container maxW={"1140px"} px={4}>
       <svg
        width="0"
        height="0"
        style={{ position: "absolute" }}
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <linearGradient id="shopGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            {/* Chakra's cyan.400 -> blue.500 hex approximations */}
            <stop offset="0%" stopColor="#06B6D4" />
            <stop offset="100%" stopColor="#3B82F6" />
          </linearGradient>
        </defs>
      </svg>
  <Flex 
   h={16}
   alignItems={"center"}
   justifyContent={"space-between"}
   flexDir={{
        base:"column",
        sm: "row"
   }}
   >
   <Text
  bgGradient={'linear(to-r, cyan.400, blue.500)'}
  bgClip='text'
  fontSize={{base: "22px", sm: "28px"}}
  fontWeight={'bold'}
  textTransform={'uppercase'}
 
  textAlign={'center'}
>
  <Link to={"/"} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>Shoppie GO{" "} 
    <Box as="span" display="inline-block" verticalAlign="middle">
              <FaShoppingCart
                size={20}
                style={{ fill: "url(#shopGrad)", verticalAlign: "middle" }}
                aria-hidden="true"
              />
            </Box>
    </Link> 
  
</Text>

<HStack spacing={2} alignItems={'center'}>
  <Link to={"/create"}>
  <Button>
    <CiSquarePlus fontSize={20}/>
  </Button>
  </Link>
  <Button onClick={toggleColorMode}>{colorMode === "light" ? <IoMoon/>: <LuSun size="20" />}
  </Button>
</HStack>
    </Flex>
    </Container>
  )
}

export default Navbar;






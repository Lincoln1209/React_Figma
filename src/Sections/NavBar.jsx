import React from 'react'
import Button from '../Components/Button'
import Container from '../Components/Container'
import Flex from '../Components/Flex'
import Logo from '../assets/Logo.png'

const NavBar = () => {
  return (
    <>
      <Container>
        <Flex className='mt-[50px]'>
          <div>
            <img src={Logo} alt="" />
          </div>
          <ul className='flex gap-5'>
            <li className='hover:text-[#89D32A]'><a href="">Home</a></li>
            <li className='hover:text-[#89D32A]'><a href="">Pages</a></li>
            <li className='hover:text-[#89D32A]'><a href="">Services</a></li>
            <li className='hover:text-[#89D32A]'><a href="">Portfolio</a></li>
            <li className='hover:text-[#89D32A]'><a href="">Blog</a></li>
            <li className='hover:text-[#89D32A]'><a href="">Contact Us</a></li>
          </ul>
          <Button>Call Now</Button>
        </Flex>
      </Container>
    </>
  )
}

export default NavBar
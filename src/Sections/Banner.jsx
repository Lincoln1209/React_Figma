import React from 'react'
import Button from '../Components/Button'
import Container from '../Components/Container'
import Flex from '../Components/Flex'
import BannerImg from '../assets/BannerImg.png'

const Banner = () => {
  return (
    <>
      <Container>
        <Flex>
          <div className='mt-[146px]'>
            <h1 className='w-[680px] h-[270px] text-[70px] font-bold leading-[90px]'>We Are Ready To Make Your New Life Happier.</h1>
            <p className='w-[627px] h-[72px] text-xl font-normal leading-[36px] mt-[30px] mb-[40px]'>We work with several leading insurance companies to secure insurance coverages tailored to meet your needs.</p>
            <Button>Get a consultation</Button>
          </div>
          <div className='absolute right-0 top-[150px]'>
            <img src={BannerImg} alt="" />
          </div>
        </Flex>
      </Container>
    </>
  )
}

export default Banner
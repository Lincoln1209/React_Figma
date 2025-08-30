import React from 'react'
import { FaArrowRight } from "react-icons/fa";

const SerCard = ({ImgSrc, heading, para}) => {
  return (
    <div className='w-[370px] h-[377px] rounded-[10px] px-[45px] py-[40px] shadow-lg text-center mx-auto mt-12'>
      <img src={ImgSrc} alt="" className='mx-auto'/>
      <h3 className='w-[207px] h-8 mt-[30px] mb-5 text-[25px] text-center mx-auto'>{heading}</h3>
      <p className='w-[280px] h-[94px] mb-[10px] text-[16px] font-normal leading-7 text-center'>{para}</p>
      <h4 className='text-[16px] flex gap-[5px] items-center justify-center'>Learn More <FaArrowRight /></h4>
    </div>
  )
}

export default SerCard
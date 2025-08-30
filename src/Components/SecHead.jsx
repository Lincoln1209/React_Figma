import React from 'react'

const SecHead = ({title, heading, para}) => {
  return (
    <div className='text-center mt-[125px]'>
      <h5 className='w-[262px] text-[16px] font-bold border-b border-dashed border-b-black text-[#89D32A] mx-auto pb-5'>{title}</h5>
      <h2 className='w-[623px] text-[40px] font-bold mx-auto mt-[30px] mb-5'>{heading}</h2>
      <p className='w-[602px] text-[16px] font-normal leading-[26px] mx-auto'>{para}</p>
    </div>
  )
}

export default SecHead
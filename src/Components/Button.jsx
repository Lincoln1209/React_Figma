import React from 'react'

const Button = ({children, className}) => {
  return (
    <button className={`${className} px-[30px] py-[15px] rounded-[10px] text-white bg-[#89D32A] cursor-pointer hover:bg-[#a6d32a]`}>{children}</button>
  )
}

export default Button
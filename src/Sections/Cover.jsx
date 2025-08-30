import React from 'react'
import Container from '../Components/Container'
import CoverImg from '../assets/CoverImg.png'
import Quotation from '../assets/Quotation.png'
import Icon from '../assets/Icon.png'

const Cover = () => {
    return (
        <>
            <Container>
                <div style={{ backgroundImage: `url(${CoverImg})` }} className="bg-cover bg-no-repeat bg-center rounded-[10px] h-[587px] mt-[130px] relative">
                    <div className='w-[447px] h-[492px] bg-white rounded-[16px] text-center mx-auto absolute top-[50px] left-[45px]'>
                        <div className='w-[356px] h-[396px] py-12 px-11'>
                            <img src={Quotation} alt="" />
                            <p className='w-[356px] h-[240px] text-[25px] leading-10 tracking-[0.2px] text-left mt-5 mb-[30px]'>This platform is one of the best companies I have dealt with in Indonesia. They’re always happy to help, and i wouldn’t hesitate to recommend them.</p>
                            <h4 className='text-[20px] text-left mb-[10px]'>Daniel Anderson</h4>
                            <div className='flex gap-2 items-center'>
                                <img src={Icon} alt="" />
                                <p>Verified customer</p>
                            </div>
                        </div>
                    </div>
                </div>
            </Container>
        </>
    )
}

export default Cover
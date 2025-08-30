import React from 'react'
import SecHead from '../Components/SecHead'
import SerCard from '../Components/SerCard'
import data from '../data/data'
import Container from '../Components/Container'
import Flex from '../Components/Flex'

const Services = () => {
  return (
    <>
      <Container>
        <SecHead title='Our Services' heading='Insurance made simple for you' para='We work with several leading insurance companies to secure insurance coverages tailored to meet your needs.' />
        <Flex>
          {
            data.map((item) => {
              const { ImgSrc, heading, para } = item
              return (
                <SerCard
                  const
                  ImgSrc={ImgSrc}
                  heading={heading}
                  para={para}
                />
              )
            })
          }
        </Flex>
      </Container>
    </>
  )
}

export default Services
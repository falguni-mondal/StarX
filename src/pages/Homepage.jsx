import React from 'react'
import Hero from '../components/home/hero/Hero'
import ProductSection from '../components/home/product/ProductSection'

const Homepage = ({data}) => {
  return (
    <div className='w-full' id='homepage'>
      <Hero />
      <ProductSection data={data}/>
    </div>
  )
}

export default Homepage
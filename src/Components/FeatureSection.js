import React from 'react'
import { features } from '../constants/index'

function FeatureSection() { 
  return (
    <div className='lg:w-[90%] mx-auto'id='feature'>
      <h3 className='tracking-wide text-blue-600 font-bold text-xl lg:text-4xl  lg:pt-20 pt-10 text-center underline'>Features</h3>
      <h5 className='tracking-wide   font-bold text-xl lg:text-7xl lg:mt-10 mt-5 text-center'>Easily Built <span className='bg-gradient-to-r from-red-500 to-blue-800 text-transparent bg-clip-text'>Your Code</span></h5>
      <div className=' grid grid-cols-1 lg:grid-cols-3 md:grid-cols-2 place-items-center gap-1  mt-10 '>
        {features.map((feature, index) => (
          <div 
            key={index} 
            className='w-[80%] min-h-[170px]  p-3 lg:p-4  rounded-xl '
          >
            <div className='flex gap-2 text-blue-600'>
              {feature.icon}
              <h4 className='font-bold  text-white'>{feature.text}</h4>
            </div>
            
            <p className='mt-1 lg:mt-5 text-gray-600'>{feature.description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default FeatureSection

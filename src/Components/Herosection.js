import React from 'react'
import video1 from './../assets/video1.mp4'
import video2 from './../assets/video2.mp4'

function Herosection() {
  return (
    <div className='flex flex-col items-center mt-6 lg:mt-20 mx-auto lg:w-[60%]'>
      <h1 className='text-4xl sm:text-6xl lg:text-7xl text-center tracking-wide '>VirtualR build tools
        <span className='bg-gradient-to-r from-red-500 to-blue-800 text-transparent bg-clip-text'>{" "}For Developers</span>
      </h1> 
      <p className='mt-10 text-lg text-center text-neutral-500 max-w-4xl'>Empower your creativity and bring your VR app ideas to life with our intuitive development tools. Get started today and turn your imagination into immersive reality!</p>
      <div className="flex justify-center my-10">
        <button type="button" className='bg-gradient-to-r from-red-500 to-blue-800 text-white py-3 px-4 mx-3 rounded-md hover:scale-105 hover:shadow-lg hover:shadow-gray-800 transition-all'>Start For Free</button>
        <a href="/docs" className='border py-3 px-4 mx-3 rounded-md hover:scale-105 hover:shadow-lg hover:shadow-gray-800 transition-all'>Documentation</a>
      </div>
      <div className="flex flex-col lg:gap-20 md:gap-5  mt-10 justify-center md:flex-row  lg:flex-row">
        <video
          autoPlay
          loop
          muted
          className='rounded-lg w-[90%] mx-auto lg:w-1/2 md:w-[40%]  border border-red-700 shadow-orange-400 lg:mx-2 my-4 '
        >
          <source src={video1} type="video/mp4" />
        </video>

        <video
          autoPlay
          loop
          muted
          className='rounded-lg w-[90%]  mx-auto lg:w-1/2 md:w-[40%] border border-red-700 shadow-orange-400 lg:mx-2 my-4'
        >
          <source src={video2} type="video/mp4" />
        </video>
      </div>
    </div>
  )
}

export default Herosection

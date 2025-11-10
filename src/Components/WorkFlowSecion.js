import React, { useEffect } from 'react'
import img from '../assets/code.jpg'
import { CheckCircle2 } from 'lucide-react'
import { useState } from 'react';

function WorkFlowSecion() {

  const [data,setData]=useState([]);
  
      useEffect(()=>{
        const fetchdata =async ()=>{
          const resource = await fetch("http://localhost:3003/checklistItems");
          const json = await resource.json();
          setData(json);
      }
      fetchdata();

      },[])

  return (
    <div id='workflow'>
      <h1 className='tracking-wide font-bold text-3xl lg:text-6xl text-center pt-20'>Accelerate Your <span className='bg-gradient-to-r from-red-500 to-blue-800 text-transparent bg-clip-text'>Coding Workflow</span></h1>
      <div className='grid grid-cols-1 mt-10 lg:mt-16 lg:grid-cols-2 lg:w-[80%] w-[95%] md:w-[85%] text-left mx-auto '>
        <div><img src={img} alt="img" className='bg-transparent bg-black  lg:w-[70%] mx-auto'/></div>
        <div className='flex flex-col justify-around '>
            {data.map((items,index)=>(
              <div key={index} className='px-2 lg:px-0 lg:mt-0 mt-8'>
                <div className='flex'><CheckCircle2 className='text-green-600'/><h1 className='font-bold text-red-600'>{items.title}</h1></div>
                <p >{items.description}</p>
              </div>
            ))}
        </div>
      </div>
    </div>
  )
}

export default WorkFlowSecion

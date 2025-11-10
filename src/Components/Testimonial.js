import {testimonials} from '../constants/index'
import React, { useEffect } from 'react'
import { useState } from 'react';

function Testimonial() {


  const [data,setData]=useState([]);
  
      useEffect(()=>{
        const fetchdata =async ()=>{
          const resource = await fetch("http://localhost:3003/testimonials");
          const json = await resource.json();
          setData(json);
      }
      fetchdata();
      },[])


  return (
    <div id="testimonial">
      <h1 className='text-bold text-2xl lg:text-6xl tracking-tight text-center pt-10 lg:pt-20'>What People Are Saying</h1>
      <div className='flex flex-wrap gap-5 justify-center mt-10 lg:mt-20'>
        {
            data.map((person,index)=>(
                <div key={index} className='flex flex-col bg-gray-950 justify-between border p-5 rounded-3xl border-red-700 w-[90%]  lg:w-[30%] hover:scale-105 hover:shadow-md hover:shadow-gray-800  transition-all'>
                    <p className='text-sm lg:text-base'>{person.text}</p>
                    <div className='flex gap-2 items-center mt-5'>
                      <img src={person.image} alt="person img" className='h-10 rounded-full'/>
                      <div>
                         <p>{person.user}</p>
                         <p className='text-gray-700 text-sm'>{person.company}</p>
                      </div>
                    </div>
                    
                </div>
            ))
        }
      </div>
    </div>
  )
}

export default Testimonial

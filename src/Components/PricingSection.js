import React, { useEffect } from 'react'
import { CheckCircle2 } from 'lucide-react'
import { useState } from 'react';

function PricingSection() {

    const [data,setData]=useState([]);

    useEffect(()=>{
        const fetchdata =async ()=>{
            const resource = await fetch("http://localhost:3003/pricingOptions");
            const json = await resource.json();
            setData(json);
        }
        fetchdata();
    },[])
    
        


    return (
        <div id='pricing'>
            <h1 className='text-3xl lg:text-6xl md:text-4xl text-center pt-10 lg:pt-20 font-bold'>Pricing</h1>
            <div className='grid grid-cols-1 lg:grid-cols-3 md:grid-cols-2 gap-10 mt-10 w-[90%] mx-auto'>
                    {data.map((opt, index) => (
                        <div key={index} className='border border-red-700 p-5 flex flex-col justify-center rounded-3xl hover:scale-105 hover:shadow-2xl hover:shadow-gray-800'>
                            <h1 className='text-center text-2xl font-bold p-5 bg-gradient-to-r from-red-900 to-blue-400 text-transparent bg-clip-text'>{opt.title} {opt.title === "Pro" && <span className='bg-gradient-to-r from-red-800 to-red-600 bg-clip-text text-transparent'>(Most Popular)</span>}</h1>
                            <p className='text-xl mt-5'>Price : {opt.price}<span className='tracking-tight'>/month</span></p>
                            <p className='underline mt-2 text-2xl'>Available Features</p>
                            <ul>
                                {opt.features.map((feature,index)=>(
                                    <div key={index} className='flex mt-2 gap-x-2'><CheckCircle2 className='text-red-500'/><li>{feature}</li></div>
                                ))}
                            </ul>
                            <button className='justify-center bg-red-500 w-max mx-auto p-3 rounded-xl tracking-wide mt-5 hover:scale-105'>Subscribe</button>
                        </div>
                        
                    ))}
            </div>
        </div>
    )
}

export default PricingSection

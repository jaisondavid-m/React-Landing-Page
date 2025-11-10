import React, { useEffect } from 'react'
import logo from './../assets/logo.png'
// import { navItems } from '../constants'
import Hamburger from 'hamburger-react'
import { useState } from 'react'

const Navbar = () => {

    const [isOpen, setOpen] = useState(false);
    const [data,setData]=useState([]);

    useEffect(()=>{
        const fetchdata =async ()=>{
        const resource = await fetch("http://localhost:3003/navItems");
        const json = await resource.json();
        setData(json);
    }
    fetchdata();
    },[])
    
    function handleClick(){
        setOpen(false);
    }

    return (
        <div className="sticky top-0 bg-black/40 backdrop-blur-md z-50">
            <nav>
                <div className="flex justify-between p-2 lg:p-4  bg-linear-to-r from-blue-600 to-red-800 lg:px-20">
                    <div className="p-2 flex items-center justify-center tracking-tight">
                        <img src={logo} className='h-10 w-10' alt="logo" />
                        <p className="text-2xl font-bold">Virtual R</p>
                    </div>
                    <div className='hidden lg:flex items-center justify-center'>
                        <ul className='flex gap-10'>
                            {data.map((items, index) => (
                                <li key={index} className='hover:underline'><a href={items.href}>{items.label}</a></li>
                            ))}
                        </ul>
                    </div>
                    <div className='hidden lg:flex items-center justify-center gap-5'>
                        <div className='bg-gradient-to-r from-red-500 to-blue-800 border-2 px-3 py-1 cursor-pointer rounded-md hover:-translate-y-1 hover:shadow-md hover:shadow-gray-700 hover:scale-105 transition-all'>Login</div>
                        <div className='bg-gradient-to-r from-red-500 to-blue-800 px-3 py-1 cursor-pointer rounded-md hover:-translate-y-1 hover:shadow-md hover:shadow-gray-700 hover:scale-105  transition-all'>Create an Account</div>
                    </div>
                    <div className="lg:hidden">
                        <Hamburger toggled={isOpen} toggle={setOpen} />
                    </div>

                </div>
                {isOpen && (

                    <div>
                        <hr/>
                        <div className='flex flex-col items-center gap-4 py-4 bg-linear-to-r from-blue-600 to-red-600 bg-gray-950'>
                            <ul className='flex flex-col text-center gap-5 font-bold'>
                                {data.map((items, index) => (
                                    <li key={index} onClick={handleClick}><a href={items.href}>{items.label}</a></li>
                                ))}
                            </ul>
                            <div className="flex gap-4 justify-center py-4">
                                <div className='bg-blue-600 border-2 px-3 py-1 cursor-pointer rounded-md'>Login</div>
                                <div className='bg-blue-800 px-3 py-1 cursor-pointer rounded-md'>Create an Account</div>
                            </div>
                        </div>
                    </div>
                )}
            </nav>
        </div>
    )
}

export default Navbar
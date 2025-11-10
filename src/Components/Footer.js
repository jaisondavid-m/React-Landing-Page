import React, { useEffect } from 'react'
import { useState } from 'react';


function Footer() {


  const [resorcedata,setresourceData]=useState([]);
  const [platformdata,setplatformData]=useState([]);
  const [communitydata,setcommunityData]=useState([]);


  useEffect(()=>{
    const fetchResources =async ()=>{
          const resource = await fetch("http://localhost:3003/resourcesLinks");
          const json = await resource.json();
          setresourceData(json);}
    const fetchPlatformdata =async ()=>{
          const resource = await fetch("http://localhost:3003/platformLinks");
          const json = await resource.json();
          setplatformData(json);
      }
      const fetchcommunitydata =async ()=>{
          const resource = await fetch("http://localhost:3003/communityLinks");
          const json = await resource.json();
          setcommunityData(json);
      }
      fetchResources();
      fetchPlatformdata();
      fetchcommunitydata();

  },[])
  
      
      


  return (
    <div className=' grid grid-cols-2 gap-y-5 lg:grid-cols-3 text-center mt-16 lg:mt-32 p-5 bg-gray-950'>
       <div>
          <h1 className='font-bold underline text-xl'>Resources</h1>
          <ul>
            {resorcedata.map((reslink,index)=>(
                <li key={index} className='pt-1 lg:pt-2'><a href={reslink.href}>{reslink.text}</a></li>
            ))}
          </ul>
       </div>
       <div>
          <h1 className='font-bold underline text-xl'>Platforms</h1>
          <ul>
            {platformdata.map((platlink,index)=>(
                <li key={index} className='pt-1 lg:pt-2'><a href={platlink.href}>{platlink.text}</a></li>
            ))}
          </ul>
       </div>
       <div>
          <h1 className='font-bold underline text-xl'>Community</h1>
          <ul>
            {communitydata.map((comlink,index)=>(
                <li key={index} className='pt-1 lg:pt-2'><a href={comlink.href}>{comlink.text}</a></li>
            ))}
          </ul>
       </div>
    </div>
  )
}

export default Footer

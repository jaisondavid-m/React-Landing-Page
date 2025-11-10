  import React,{lazy,Suspense} from 'react'
  import Navbar from '../Components/Navbar'
  import { useState } from 'react'
  import Button from '../Components/Button'
  import Footer from '../Components/Footer'
  const Herosection=React.lazy(()=> import('../Components/Herosection') )
  const FeatureSection=React.lazy(()=> import('../Components/FeatureSection') )
  const WorkFlowSecion=React.lazy(()=> import('../Components/WorkFlowSecion') )
  const PricingSection=React.lazy(()=> import('../Components/PricingSection') )
  const Testimonial=React.lazy(()=> import('../Components/Testimonial') )

  function Home() {
      const [nextpart,setNextpart]=useState(0);
      const handleNextpart = ()=>{
          setNextpart(pre=>pre+1);
      }

    return (
      <div>
        <Navbar/>
        <Herosection/>
        <Suspense fallback={<h1 className='font-4xl text-center py-5 text-red-600'>Loading...</h1>}>
            {nextpart>=1 && <FeatureSection/>}
            {nextpart>=2 && <WorkFlowSecion/>}
            {nextpart>=3 && <PricingSection/>}
            {nextpart>=4 && <Testimonial/>}
        </Suspense>
        {nextpart < 4 && (
          <div className="text-center my-10">
            <Button onClick={handleNextpart}/>
          </div>
        )}
        <Footer/>
      </div>
    )
  }

export default Home

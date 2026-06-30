import React from 'react'
import Leftcontent from './leftcontent.jsx'
import Rightcontent from './rightcontent.jsx'
import FooterStats from './footer.jsx'


const Section2 = () => {
  return (
    <>
    <div className='h-screen w-full flex'>
        <Leftcontent/>
        <Rightcontent/>
        
      </div>
      <FooterStats/>


      </>
  )
}

export default Section2

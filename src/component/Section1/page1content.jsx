import React from 'react'
import Lefttext from './lefttext.jsx'
import Righttext from './righttext.jsx'

const Page1content = (props) => {
    
  return (
    <div className='px-18 py-4 h-full w-full flex justify-between items-center pr-8'>
        <Lefttext/>
        <Righttext user={props.user} />
    </div>
  )
}

export default Page1content

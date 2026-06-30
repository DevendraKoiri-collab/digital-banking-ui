import React from 'react'
import Rightcard from './rightcard'

const Righttext = (props) => {
    
  return (
    <div className='h-140 w-3/4 flex gap-10 justify-center  overflow-x-auto' >
      {props.user.map(function (elem)
      {
        return <Rightcard id={elem.id} img={elem.image} intro={elem.title} btn={elem.button}/>
      })}
    
      
    </div>
  )
}

export default Righttext

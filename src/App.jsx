import React from 'react'
import Section1 from './component/Section1/Section1'
import Section2 from './component/section2/Section2'


const App = () => {

 const cards = [
  {
    id: 1,
    number: "1",
    image:
      "https://images.unsplash.com/photo-1781379947386-c19f88431d5f?w=500&auto=format&fit=crop&q=60",
    title: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    button: "Satisfied",
  },
  {
    id: 2,
    number: "2",
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500&auto=format&fit=crop&q=60",
    title: "Customer engagement helps build long-term relationships.",
    button: "Learn More",
  },
  {
    id: 3,
    number: "3",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&auto=format&fit=crop&q=60",
    title: "Digital banking provides seamless financial services.",
    button: "Unbanked",
  },
      { id: 4,
    number: "4",
    image: "https://plus.unsplash.com/premium_photo-1671581559799-5d370f768feb?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDI2M3x0b3dKWkZza3BHZ3x8ZW58MHx8fHx8",
    title: "Freelancers receiving secure international payments.",
    button: "Start Now",
  },
  {
    id: 5,
    number: "5",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=500&auto=format&fit=crop&q=60",
    title: "Families planning savings and investment opportunities.",
    button: "Join",
  },
];
  return (
    <div>   
     <Section1  user={cards}/>
     <Section2 />
    </div>
  )
}

export default App

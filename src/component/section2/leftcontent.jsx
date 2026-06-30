import React from 'react'
import {
  Smartphone,
  ShieldCheck,
  BarChart3,
  Headphones,
  ArrowRight
} from "lucide-react";
const Leftcontent = () => {
  return (
    <div className='h-screen w-55/100 p-20'>
        <button className='h-10 w-40 bg-blue-600 uppercase rounded-3xl text-white font-medium'>Smart banking</button>
        <h1 className='pt-5 font-bold text-black text-4xl '>Banking AnyTime,</h1>
          <h1 className='pt-5 font-bold text-blue-400 text-4xl'>AnyWhere</h1>
          <br />
          <p className='text-gray-500'> Experience the future of banking with our secure,</p>
          <p className='text-gray-500'>fast  and user-friendly digital solution</p>
          <br />


          <div className="outer flex flex-wrap justify-between ">

            <div className="first ">
                <div className="outer flex">
                       <div className="h-14 w-14 rounded-full bg-blue-100 flex items-center justify-center">
                  <Smartphone size={28} className="text-blue-600" />
                      </div>
                      
              <div className="content pl-4">
                <h3 className=' text-xl font-bold text-nowrap'>Easy Transactions</h3>
               <p className=' text-gray-600' >send money,pay bills and</p>
               <p  className=' text-gray-600 mb-5'>recharge anytime</p>
               </div>
              </div>
            </div>
           



           <div className="second">
                <div className="outer flex">
                       <div className="h-14 w-14 rounded-full bg-blue-100 flex items-center justify-center">
                  <ShieldCheck size={28} className="text-blue-600" />
                      </div>
                      
              <div className="content pl-4">
                <h3 className=' text-xl font-bold text-nowrap'>Bank Level transaction</h3>
               <p className=' text-gray-600' >your data is protected with</p>
               <p  className=' text-gray-600 mb-5'>advanced encryption</p>
               </div>
              </div>
            </div>
           

           <div className="third ">
                <div className="outer flex">
                       <div className="h-14 w-14 rounded-full bg-blue-100 flex items-center justify-center">
                  <BarChart3 size={28} className="text-blue-600" />
                      </div>
                      
              <div className="content pl-4">
                <h3 className=' text-xl font-bold text-nowrap'>Track and Manage</h3>
               <p className=' text-gray-600' >monitor your transaction</p>
               <p  className=' text-gray-600 mb-5'>and maintain your finance</p>
               </div>
              </div>
            </div>
           




           <div className="fourth ">
                <div className="outer flex">
                       <div className="h-14 w-14 rounded-full bg-blue-100 flex items-center justify-center">
                  <Smartphone size={28} className="text-blue-600" />
                      </div>
                      
              <div className="content pl-4">
                <h3 className=' text-xl font-bold text-nowrap'>24/7 Support</h3>
               <p className=' text-gray-600' >our support team is here</p>
               <p  className=' text-gray-600 mb-5'>always to help you</p>
               </div>
              </div>
            </div>

            </div>
             <div className="lower flex justify-around pt-20">
                   <button className='h-10 w-50 rounded-2xl bg-blue-500 text-white flex justify-around items-center' >Download App <span><ArrowRight/></span></button>
                   <div className="icons">
                      <p className=' text-gray-600  font-medium ' >Available on</p>
                      <div className="img flex justify-start gap-2">
                         <img src="https://th.bing.com/th/id/R.0972e1a8c408a5269de8959dc9853fd4?rik=R2VFwjMTJEuHnw&riu=http%3a%2f%2fclipart-library.com%2fimages_k%2fapple-logo-transparent-background%2fapple-logo-transparent-background-19.jpg&ehk=xnmKxxe7oQMMeq1yfRP%2foIbt6J%2f1MqQA6pXh35bZCKs%3d&risl=&pid=ImgRaw&r=0" alt="logo" className=' h-5 w-6  bg-cover'></img>
                      <img src="https://th.bing.com/th/id/OIP.8LeaM8UJ_yM4QPfb3wrecgHaHa?w=200&h=200&c=7&r=0&o=7&pid=1.7&rm=3" alt="logo" className=' h-5 w-6  bg-cover'></img>

                      </div>
                     </div>
                  
             </div>
          
           
    </div>
  )
}

export default Leftcontent

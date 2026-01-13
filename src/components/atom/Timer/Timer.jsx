import React, { useEffect, useState } from 'react';
import './Timer.css';

export default function Timer(){

   const[currentTimer,setTimer]= useState(new Date());

   useEffect(()=>{
    const timerId= setInterval(()=>setTimer(new Date()) ,1000)
     //alert("missy")
    return ()=>clearInterval(timerId)
  
 })

   return(
    <h4 className='text-xl font-bold text-indigo-700' >{currentTimer.toLocaleTimeString()}</h4>
   )
}
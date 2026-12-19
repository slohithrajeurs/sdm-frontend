import React from 'react'
import Card from './Card'
import image from '../assets/image.png'
import { useNavigate } from 'react-router-dom'
export default function Products() {
  const nav = useNavigate ()
  return (
    
    <div style={{display:'flex',justifyContent:'center',alignItems:'center',gap:'50px'}}>
     <button onClick={()=>nav("/raraa")}>About Page</button>
      <button onClick={()=>nav ("/")}>Home Page</button>  
    
    <Card image={image} name={"kjlug"} price={"4545"}/>
    <Card image={image} name={"holug"} price={"7754"}/>
    <Card image={image} name={"lug"} price={"7558"}/>
    <Card image={image} name={"jlug"} price={"3544"}/>
     </div>
    
  )
}  

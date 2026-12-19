import React from 'react'
import { useNavigate } from 'react-router-dom'
export default function About() {
  const nav = useNavigate()
  return (
    <div>
     <button onClick={()=>nav("/")}>Home Page</button>
      <button onClick={()=>nav ("/Img")}>Products Page</button>
    </div>
  )
}

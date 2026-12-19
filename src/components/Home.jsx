import React from 'react'
import {useNavigate } from "react-router-dom"

export default function Home() {
  const nav = useNavigate();
  //const fnName = ()=>{
//
  //}
  return (
    <div>
      <button onClick={()=>nav("/raraa")}>About Page</button>
      <button onClick={()=>nav ("/Img")}>Products Page</button>
      <button onClick={()=>nav ("/state")}>State Page</button>
    <button onClick={()=>nav ("/form")}>Form Page</button>
    </div>
  )
}

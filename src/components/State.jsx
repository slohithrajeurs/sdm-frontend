import React from 'react'
import { use } from 'react'
import { useState,useEffect } from 'react'

export default function State() {
    //const [ state, setState] = useState(Iv)
const [text, setText]= useState("MERN")
const [num,setNum]=useState(0)
const [isDark,setIsDark]=useState(false)
const addNum=()=> {
    setNum(num+1)
}  
const subNum=()=> {
    setNum(num-1)
}  

// ternary operator 
// condition ? true block : false block

// useEffect(function,[dependencie arrary])
useEffect(()=>{
console.log("yano yan samachara")
},[num,isDark])
return (
    <div style={{
        backgroundColor: isDark? "black" : "white"
    }}>
<p>{text}</p>
<button onClick={()=>setText("ning yakee bekuu")}>Change Text</button>
<br />
<button onClick={addNum}>+</button>
<p>{num}</p>
<button onClick={subNum}>-</button>
<br/>
<button onClick={()=>setIsDark(!isDark )}>kareyaa</button>

    </div>
  )
}

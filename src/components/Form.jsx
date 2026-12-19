import React, { useEffect } from 'react'
import { useState } from 'react'
import Card from './Card'
import axios from "axios"
export default function Form() {
  const [data,setData] = useState({
    pname:'',
    pprice:0,
    pimage:''
  }) 
const [products,setPoducts]=useState([])
  const handle=(e)=>{  
    //setData({})
    setData({...data,[e.target.name]:e.target.value})   
}
const handleSubmit=async()=>{
    try {
      const res = await axios.post("http://localhost:/5000/api/add",data)
     setPoducts(res.data)
      console.log(res)
alert("data added")
    } catch (error) {
      console.log(error) 
      alert(error) 
    }
}
const hii=async()=>{
  try {
    const dt=await axios.get("http://loalhost:/5000/api/ret",)
    console.log(dt)
  } catch (error) {
    console.log(error)
  }
}
useEffect(()=>hii ,[])
// map function 
// [].map(arrow function ()=>(design))
    return ( 
    <div>
        
    <label >Name:</label>
    <input type="text" placeholder='product name' name='pname' onChange={handle} value={data.pname}/>
    <br />
    <label >Image:</label>
    <input type="text" placeholder='Image' onChange={handle} value={data.pimage} name='pimage'/>
    <br />
    <label >Price:</label>
    <input type="number" placeholder='Price' name='pprice' onChange={handle} value={data.pprice }/>
        <br/>
        <button onClick={handleSubmit}>Submit</button>
      <div style={{display:'flex',justifyContent:'center',alignItems:'center',gap:'50px'}}>
        {products.map((prod,idx)=>(
            <Card key={idx} image={prod.pimage} name={prod.pname} price={prod.pprice} pid={prod._id}/>
        ))}

      </div>
    </div>
  )
}

import React, { useEffect, useState } from 'react'
import Card from './Card'
import axios from "axios"

export default function Form() {

  const [data, setData] = useState({
    pname: '',
    pprice: 0,
    pimage: ''
  })

  const [products, setPoducts] = useState([])

  const handle = (e) => {
    setData({ ...data, [e.target.name]: e.target.value })
  }

  const handleSubmit = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/add", data)
      setPoducts(res.data)
      console.log(res)
      alert("Data added")
    } catch (error) {
      console.log(error)
      alert(error)
    }
  }

  const hii = async () => {
    try {
      const dt = await axios.get("http://localhost:5000/api/ret")
      console.log(dt)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    hii()
  }, [])

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#f1f5f9',
      padding: '40px 20px',
      fontFamily: 'Arial, sans-serif'
    }}>

      <h1 style={{
        textAlign: 'center',
        color: '#1e293b',
        marginBottom: '30px'
      }}>
        Product Management
      </h1>

      <div style={{
        width: '350px',
        margin: 'auto',
        backgroundColor: 'white',
        padding: '30px',
        borderRadius: '15px',
        boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
      }}>

        <h2 style={{
          textAlign: 'center',
          color: '#2563eb',
          marginBottom: '25px'
        }}>
          Add Product
        </h2>

        <label style={{ fontWeight: 'bold', color: '#334155' }}>
          Product Name:
        </label>

        <input
          type="text"
          placeholder="Enter product name"
          name="pname"
          onChange={handle}
          value={data.pname}
          style={{
            width: '100%',
            padding: '12px',
            margin: '10px 0 20px',
            border: '1px solid #cbd5e1',
            borderRadius: '7px',
            boxSizing: 'border-box'
          }}
        />

        <label style={{ fontWeight: 'bold', color: '#334155' }}>
          Product Image:
        </label>

        <input
          type="text"
          placeholder="Enter image URL"
          onChange={handle}
          value={data.pimage}
          name="pimage"
          style={{
            width: '100%',
            padding: '12px',
            margin: '10px 0 20px',
            border: '1px solid #cbd5e1',
            borderRadius: '7px',
            boxSizing: 'border-box'
          }}
        />

        <label style={{ fontWeight: 'bold', color: '#334155' }}>
          Product Price:
        </label>

        <input
          type="number"
          placeholder="Enter price"
          name="pprice"
          onChange={handle}
          value={data.pprice}
          style={{
            width: '100%',
            padding: '12px',
            margin: '10px 0 20px',
            border: '1px solid #cbd5e1',
            borderRadius: '7px',
            boxSizing: 'border-box'
          }}
        />

        <button
          onClick={handleSubmit}
          style={{
            width: '100%',
            padding: '13px',
            backgroundColor: '#2563eb',
            color: 'white',
            border: 'none',
            borderRadius: '7px',
            fontSize: '16px',
            fontWeight: 'bold',
            cursor: 'pointer'
          }}
        >
          + Add Product
        </button>

      </div>

      <h2 style={{
        textAlign: 'center',
        color: '#1e293b',
        marginTop: '40px'
      }}>
        Product List
      </h2>

      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '30px',
        flexWrap: 'wrap',
        marginTop: '25px'
      }}>

        {products.map((prod, idx) => (
          <Card
            key={idx}
            image={prod.pimage}
            name={prod.pname}
            price={prod.pprice}
            pid={prod._id}
          />
        ))}

      </div>

    </div>
  )
}

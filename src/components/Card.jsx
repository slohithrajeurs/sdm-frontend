import React from 'react'
import axios from 'axios'

export default function Card({image, name, price,pid}) {
    const st1= {
    backgroundColor:'lightblue',color:'black',height:'355px',width:'333px',border:'2px solid black',margin:'70px',display:'flex',justifyContent:'center',alignItems:'center',gap:'50px'}
 const handleDelete =async(pid)=>{
  try {
    const jii=await axios.delete(`http://localhost:5000/api/delete/pid`)
    console.log(jii)
  } catch (error) {
    console.log(error)
  }
 } 
    return (
    <div style={st1}>
      <img src={image} alt="not found" height={200}width={200} />
      <h1>{name}</h1>
      <h2>{price}</h2>
      <button onClick={()=>handleDelete(pid)}>delete</button>
    </div>
  )

}

import React from 'react'
import axios from 'axios'

export default function Card({image, name, price, pid}) {

  const st1 = {
    backgroundColor: '#ffffff',
    color: '#333333',
    height: '355px',
    width: '333px',
    border: '1px solid #ddd',
    borderRadius: '15px',
    margin: '30px',
    padding: '15px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '15px',
    boxShadow: '0px 4px 12px rgba(0,0,0,0.15)'
  }

  const handleDelete = async (pid) => {
    try {
      const jii = await axios.delete(`http://localhost:5000/api/delete/pid`)
      console.log(jii)
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <div style={st1}>

      <img
        src={image}
        alt="not found"
        height={180}
        width={220}
        style={{
          objectFit: 'cover',
          borderRadius: '10px'
        }}
      />

      <h1 style={{
        fontSize: '24px',
        color: '#1e293b',
        margin: '5px'
      }}>
        {name}
      </h1>

      <h2 style={{
        fontSize: '20px',
        color: '#16a34a',
        margin: '5px'
      }}>
        ₹ {price}
      </h2>

      <button
        onClick={() => handleDelete(pid)}
        style={{
          backgroundColor: '#ef4444',
          color: 'white',
          border: 'none',
          padding: '10px 30px',
          borderRadius: '8px',
          fontSize: '16px',
          cursor: 'pointer',
          fontWeight: 'bold'
        }}
      >
        Delete
      </button>

    </div>
  )
}

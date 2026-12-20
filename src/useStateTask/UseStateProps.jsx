import React, { useState } from 'react'
import './UseStateProps.css'
export default function UseStateProps(props) {
    let [like,setLike]=useState("🤍 0 Likes")
    let handle=()=>{
        if(like=="🤍 0 Likes"){
            setLike("❤️ 1 Like")
        }else{
            setLike("🤍 0 Likes")
        }
    }
  return (
    <>
    <div className='main'>
        <div className='box1'> 
        <img src={props.image} alt="" />
        <h3>{props.name}</h3>
       </div>
       <div className='box2'>
        <img src={props.post} alt="" />
        <button onClick={handle}>{like}</button>
        <p>{props.caption}</p>
        </div>
        </div>
   </>
  )
}

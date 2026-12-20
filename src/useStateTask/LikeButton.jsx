import React,{useState} from 'react'
import './LikeButton.css'
export default function LikeButton() {
    let [like,setLike]=useState("❤️")
    let handle=()=>{
        if(like == "❤️"){
setLike("🤍")
    }else{
        setLike("❤️")
    }
}

  return (
    <div className='box'>
        <div className='main'>
        <h2>React Like Button</h2>
        <p>Show some love..!</p>
      <button onClick={handle}>{like}</button>
      </div>
    </div>
  )
}

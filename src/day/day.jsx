import React from "react"
import ReactDOM from "react-dom/client"


let greet=""
let message=""
let emoji=""
let style={}

let date=new Date(2026,10,29,22,20)
let time=date.getHours()
if(time >=5 && time<12){
    greet="Good Morning!"
    message="A beautiful day is waiting for you.MAke it count!"
    emoji="🌄"
    style={
        background:"orange"
    }
}
else if(time>=12 && time<17){
    greet="Good Afternoon!"
    message="Keep going,you are doing great. Stay focused and hydrated."
    emoji="☀️"
    style={
        background:"red"
    }

}
else{
    greet="Good Night!"
    message="Relax your mind and get ready for a fresh tomorrow."
    emoji="🌙"
    style={
        background:"blue"
    }
}

// current date
let day=String(date.getDate())
let month=String(date.getMonth()+1)
let year=String(date.getFullYear())

// current time
let hours=String(date.getHours())
let minutes=String(date.getMinutes())


if(hours.length<2){
    hours="0"+hours
}
if(minutes.length<2){
    minutes="0"+minutes
}


let ele=ReactDOM.createRoot(document.getElementById("root"))
ele.render(
    <div style={style}>
        <div>
        <h1>MY DAY</h1>
        <p>A FRESH START EVERY DAY 💫</p>
        </div>
        <div>
            <div>
                <p>YOUR DAILY INSPIRATION 🚀</p>
                <p>{emoji}</p>
                <h1>{greet}</h1>
                <p>{message}</p>
                <hr/>
                <div>
                    <div>
                        <span>📅DATE </span>
                        <span> {day} / {month} / {year}</span>
                    </div>
                    <div>
                        <span>⌛TIME  </span>
                        <span>{hours} : {minutes}</span>
                    </div>
                </div>
                <button>ENJOY YOUR MOMENT 😇</button>
            </div>
        </div>

    </div>
)


import React from "react";
import ReactDOM from 'react-dom/client'
import App from "../App"


ReactDOM.createRoot(document.getElementById("root")).render(
    <React.StrictMode>
        <App/>
    </React.StrictMode>
) 

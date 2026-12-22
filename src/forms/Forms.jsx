import React, {useState} from 'react'
import './Forms.css'
export default function Forms() {
    let [data,setdata] = useState({uname:"",mail:"",pass:"",gen:"",skill:[],course:"",city:""})

    let handlename=(e)=>{
        setdata({...data,uname:e.target.value})
    }
    let handlemail=(e)=>{
        setdata({...data,mail:e.target.value})
    }
    let handlepass=(e)=>{
        setdata({...data,pass:e.target.value})
    }
    let handlegen=(e)=>{
        setdata({...data,gen:e.target.value})
    }
    let handleskill=(e)=>{
        if(true){
        setdata({...data,skill:[...data.skill,e.target.value]})
        }
    }
    let handlecourse=(e)=>{
        setdata({...data,course:e.target.value})
    }
    let handlecity=(e)=>{
        setdata({...data,city:e.target.value})
    }
    let handlesubmit=(e)=>{
        e.preventDefault()
        console.log("Registration Details : ")
        console.log("Name : ",data.uname)
        console.log("Email : ",data.mail)
        console.log("Password : ",data.pass)
        console.log("Gender : ",data.gen)
        console.log("Skills : ",data.skill)
        console.log("Course : ",data.course)
        console.log("City : ",data.city)


    }

    return (
        
      <div className='mainbox'>
        <div className='box'>
        <div className='heading'>
        <h1>Registration From</h1>
        <p>Create Your Account</p>
        </div>
        <form onSubmit={handlesubmit}>
            <div className='sub'>
            <label>Name</label><br/>
            <input type="text" placeholder='enter your name' required onChange={handlename}/><br/>
            </div>
            <div className='sub'>
            <label>Email</label><br/>
            <input type="mail" placeholder='abc@gmail.com' required onChange={handlemail}/><br/>
            </div>
            <div className='sub'>
            <label>Password</label><br/>
            <input type="password" placeholder='enter password' required onChange={handlepass}/><br/>
            </div>
            <div>
            <label >Gender</label><br/>
            <div className='opt'>
            <input type="radio" name='gender' value='Male' onChange={handlegen}/>Male
            <input type="radio" name='gender' value='Female' onChange={handlegen}/>Female<br/>
            </div>
            </div>
            <div>
            <label >Skills</label><br/>
            <div className='opt'>
            <input type="checkbox" name='skill' value='HTML'onChange={handleskill}/>HTML 
            <input type="checkbox" name='skill' value='CSS'onChange={handleskill}/>CSS 
            <input type="checkbox" name='skill' value='JS' onChange={handleskill}/>JAVA SCRIPT 
            </div>
            </div>
            <div>
            <label>Course</label><br/>
            <select onChange={handlecourse} className='subbox'>
                <option value="">Select Course</option>
                <option value="Java FullStack">Java FullStack</option>
                <option value="Python FullStack">Python FullStack</option>
                <option value="MERN FullStack">MERN FullStack</option>
                <option value="Data Analyst">Data Analyst</option>
            </select><br/>
            </div>
            <div className='sub'>
            <label >City</label><br/>
            <input type="text" placeholder='enter city' onChange={handlecity}/><br/>
            </div>
            <input type="submit" value='Register Now' className='button'/>
            

        </form>

        </div>

      </div>
     
    )
  }


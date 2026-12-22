
// <===================FOOD WEBSITE===================>
// import React from 'react'
// import ReactDom from 'react-dom/client'
// import Navbar from './foodWebsite/navbar/Navbar'
// import Banner from './foodWebsite/banner/Banner'
// import Categories from './foodWebsite/category/Categories'
// import FoodCard from './foodWebsite/foodcard/FoodCard'
// import Offers from './foodWebsite/offers/Offers'
// import Footer from './foodWebsite/footer/Footer'
// function App(){
//     return (
//         <>
//         <Navbar/>
//         <Banner/>
//         <Categories/>
//         <FoodCard/>
//         <Offers/>
//         <Footer/>
//         </>
//     )
// }

// export default App




// <====================NETFLIX MOVIE CARDS=================>
// import React from 'react'
// import NetflixCard from './cards/NetflixCard'

// let movies=[
//     {url : "assets/movie1.jpeg" ,name :"Brochevarevaru"},
//     {url : "assets/movie2.jpg" ,name :"Virata parvam"},
//     {url : "assets/movie3.webp" ,name :"ENE-Repeat"},
//     {url : "assets/movie4.jpg" ,name :"Aww"},
//     {url : "assets/movie5.jpg" ,name :"Irumudi"},
//     {url : "assets/movie6.jpg" ,name :"DC"},
//     {url : "assets/movie7.jpeg" ,name :"Bethlehem Kudumba Unit"},
//     {url : "assets/movie8.jpeg" ,name :"Guntur Karam"},
//     {url : "assets/movie9.jpeg" ,name :"Major"},
//     {url : "assets/movie10.webp" ,name :"OM"}
// ]
// export default function App() {
//   return (
//     <div>
//         <div style={{display:"flex",flexWrap:"wrap",justifyContent:"center"}}>
//         {movies.map((cv,i)=>{
//             return <NetflixCard url={cv.url}
//              num={i+1}
//             name={cv.name}/>
//         })}
//      </div>
//     </div>
//   )
// }


// <===============COUNT TASK==================>

// import React, { Component } from 'react'
// import CountTask from './state/CountTask'

// export default class App extends Component {
//   render() {
//     return (
//       <div>
//     <CountTask/>
//       </div>
//     )
//   }
// }

// <============LIKE BUTTON==============>
// import React from 'react'
// import LikeButton from './useStateTask/LikeButton'

// export default function App() {
//   return (
//     <div>
//       <LikeButton/>
//     </div>
//   )
// }

// <===============INSTAGRAM POST=================>
// import React from 'react'
// import InstaPost from './useStateTask/InstaPost'

// export default function App() {
//   let details=[
//     {name:"surya_jyo_11",
//     url:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHq_2KqCrwmDwNIySdoKF0lJzppgVDNLMNnvaNDRdRmHxcav2B7PgcUzhC&s=10",
//     image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCYwfwhsU9do0_wWO2_qvmQF-96KnHD9TIBcy0kyFZ0NarTfC7KV3sNeDR&s=10",
//  caption:"Call me Sir , ROLEX SIR 🔥"}
//   ]
//   return (
//     <div>
//       <div  style={{display:"flex",justifyContent:"center",alignItems:"center",height:"100vh",width:"100vw"}}>
//       {details.map((cv,i)=>{
//         return<InstaPost name={cv.name}
//         image={cv.url}
//         post={cv.image}
//         caption={cv.caption}
//         />
//       })}
//       {/* <UseStateProps /> */}
//     </div>
//     </div>
//   )
// }


// <==================form===============>
import React, { Component } from 'react'
import Forms from './forms/Forms'

export default class App extends Component {
  render() {
    return (
      <div>
        <Forms/>
      </div>
    )
  }
}

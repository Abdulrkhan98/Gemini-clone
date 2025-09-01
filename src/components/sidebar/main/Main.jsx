import React, { useContext } from 'react'
import "./Main.css"
import { assets } from '../../../assets/assets.js/assets'
import { Context } from '../../../context/context';

const Main = () => {
 console.log(useContext(Context))
  const [onSent,recentPrompt,showResult,loading,resultData,setInput,input] = useContext(Context)
//   console.log(show)

//   return (
//     <div className='main'>
//         <div className="nav">
//             <p>Gemini</p>
//             <img src={assets.user_icon} alt=""/>

//         </div>
//         <div className="main-container">
//             <div className="greet">
//                 <p><span>Hello, dev</span></p>
//                 <p>How can I help you today</p>
//             </div>
//             <div className="cards">
//                 <div className="card">
//                 <p>Suggest beautiful places to see on an upcoming road trips</p>
//                 <img src={assets.compass_icon} alt=""/>
//                 </div>
//                  <div className="card">
//                 <p>Briefly summarize this concept : urban planning</p>
//                 <img src={assets.bulb_icon} alt=""/>
//                 </div>
//                  <div className="card">
//                 <p>Brainstorming team bonding activities for our work retreat</p>
//                 <img src={assets.message_icon} alt=""/>
//                 </div>
//                  <div className="card">
//                 <p>Improve the readability of the following code</p>
//                 <img src={assets.code_icon} alt=""/>
//                 </div>
//             </div>
//             <div className="main-bottom">
//                 <div className="search-box">
//                     <input onChange={(e)=>setInput(e.target.value)} value={input} type="text" placeholder="Enter a prompt here"/>
//                    <img src={assets.gallery_icon} alt="" />
//                    <img src={assets.mic_icon} alt="" />
//                    <img onClick={()=>onSent()} src={assets.send_icon} alt="" />
//                 </div>
         
//             <p className="bottom-info">
//                 Gemini may pay inaccurate info, including about people, so double-check its responses Your privacy and gemini apps
//             </p>
       
//        </div>
//              </div>
//     </div>
//   )
}

export default Main
import { useState } from "react";
export default function LikeButton(){
   let [isLiked,setIsLiked]=useState(false);
   let [Counter,isCounter]=useState(0);

  
   let toggleLiked=()=>{
    setIsLiked(!isLiked);
    isCounter(Counter+1);
   }
   let colorStyle={
    color:"red"
   }
   
    return(
        <div>
            <button>clicks={Counter}</button>
             <p onClick={toggleLiked}>
               {isLiked?<i  className="fa-regular fa-heart"></i>:<i style={colorStyle}className="fa-solid fa-heart"></i>}
              
             </p>
        </div>
    )
}

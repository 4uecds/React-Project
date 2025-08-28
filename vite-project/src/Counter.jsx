import { useState } from "react";
function init(){
    console.log("init executed");
    return Math.random();
}
export default function Counter(){
let [counter,setCounter]=useState(init); 

let incCount=()=>{
    setCounter((currCounter)=>{
     return currCounter+1;
    });

    
};
  



    return(
        <div>
            <h3>Count={counter}</h3>
            <button onClick={incCount}>Increase Count </button>
        </div>
    )
}

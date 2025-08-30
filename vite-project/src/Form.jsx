import { useState } from "react"

export default function Form(){
    let [fullName,setFullName]=useState("");
    let handleFullName=(event)=>{
     let changes=event.target.value;
     setFullName(changes);
    }
    return(
        <form >
            <input placeholder="Enter your Name:" type="text" value={fullName} onChange={handleFullName}/>
            <button>Submit</button>
        </form>
    )
}
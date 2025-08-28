import { useState } from "react";
export default function LudoBoard(){
    let[moves,setMoves]=useState({Blue:0,yellow:0,green:0,red:0});
    let [movesarr,setMovesArr]=useState("");
    let updateBlue=()=>{
        setMoves((previous)=>{
           return previous={...previous, Blue : previous.Blue +1 }
        })
    } 
    let updateyellow=()=>{
        setMoves((previous)=>{
           return previous={...previous, yellow : previous.yellow +1 }
        })
    } 
    let updategreen=()=>{
        setMoves((previous)=>{
           return previous={...previous, green : previous.green +1 }
        })
    } 
    let updatered=()=>{
        setMoves((previous)=>{
           return previous={...previous, red : previous.red +1 }
        })
    } 
    let clickHeading=()=>{
        setMovesArr((previous)=>{
            return previous=[...previous,"  one move"];
        })
    }
   return(
         <div>
            <h3 onClick={clickHeading}>Game Begins{movesarr}</h3>
            <div className="board">
                <p>Blue moves={moves.Blue}</p>
                <button style={{backgroundColor: "blue"}} onClick={updateBlue}>+1</button>
                <p>yellow moves={moves.yellow}</p>
                <button style={{backgroundColor: "yellow",color:"black"}} onClick={updateyellow}>+1</button>
                <p>Green moves={moves.green}</p>
                <button style={{backgroundColor: "green"}}onClick={updategreen}>+1</button>
                <p>red moves={moves.red}</p>
                <button style={{backgroundColor: "red"}}onClick={updatered}>+1</button>
            </div>
         </div>
   )
}
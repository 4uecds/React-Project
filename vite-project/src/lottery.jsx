import { useState } from "react";
import "./lottery.css";
import {genTicket,sum} from "./getnumber";
import Ticket from "./ticket";
import Button from "./Button";


export default function Lottery({n=3,winCondition}){
    let [ticket,setTicket]=useState(genTicket(n));
    let isWinning= winCondition(ticket);
    let Regenerate=()=>{
        setTicket(()=>{
            return genTicket(n);
        })
    }
   return ( 
    <div>
        <h1> Lottery Game</h1>
          <Ticket ticket={ticket}/>
          <Button action={Regenerate}/>
        <h3>{isWinning  && "Congralulation, you won!"}</h3>
    </div>
   )
}
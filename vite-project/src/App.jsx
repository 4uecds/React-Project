import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css';
import Counter from './Counter'
import LikeButton from './LikeButton';
import LudoBoard from './ludoBoard'
import TodoList from './todoList';
import Lottery from './lottery';
import Ticket from './ticket';
import { sum } from './getnumber';
import Form from './Form';


function App() {
let winCondition=(ticket)=>{
   return ticket[0]==0;
}  

  return (
    <div>
      {/* <p>States in React</p>
      
      <LikeButton/>
      <Counter/> */}
      {/* <LudoBoard/> */}
      {/* <TodoList/> */}
      {/* <Lottery/> */}
      {/* <TicketNum num={5} />
      <TicketNum num={4} />
      <TicketNum num={6} /> */}
      {/* <Ticket ticket={[2,3,4]}/>
      <Ticket ticket={[4,3,4]}/>
      <Ticket ticket={[9,3,0,6,8]}/> */}
      {/* <Lottery n={3} winCondition={winCondition}/> */}
      <Form/>
    </div>
  )
}

export default App

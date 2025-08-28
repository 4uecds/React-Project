import { v4 as uuidv4 } from 'uuid';
import { useState } from "react";
export default function TodoList(){
    let[todos,setTodos]=useState([{tasks:"sample tasks",id:uuidv4(),isDone:false}]);
    let[newTodo,setNewTodo]=useState("");
    let addNewTask=()=>{
        setTodos((prevTodos)=>{
        return [...prevTodos,{tasks:newTodo,id:uuidv4(),isDone:false}]
        })
        setNewTodo("");
        
    }
    let updateTodoValue=(event)=>{
     setNewTodo(event.target.value);
    }
    let deleteTodo= (id)=>{
    
     setTodos(todos.filter((prevArr)=>prevArr.id!=id));

        
    }
    let markAllAsDone=()=>{
        setTodos((prevTodos)=>
            prevTodos.map((todo)=>{
          return{
            ...todo,
            isDone:true,
           };
          })
            );
              };
    let markAsDone=(id)=>{
        setTodos((prevTodos)=>
            prevTodos.map((todo)=>{
                if(todo.id==id){
                    return{
            ...todo,
            isDone:true,
              };
              }else{
                return todo;
              }
          
          })
            );
    }

    

    

    return(
        <div>
            
            <input type="text" placeholder="Add a Task" value={newTodo} onChange={updateTodoValue} />
            <br />
            <button onClick={addNewTask}>ADD</button>
            <br /><br /><br /><br />
            <hr />
             <h3>Task Todo</h3>
             <ul>
                 {
                    todos.map((todo)=>(
                        <li key={todo.id}>
                           <span style={todo.isDone?{textDecorationLine:"line-through"}:{}}>{todo.tasks}
                            </span> 
                           &nbsp;
                           <button onClick={()=>deleteTodo(todo.id)}>
                            Delete

                           </button>
                           &nbsp;
                           &nbsp;
                           
                            <button onClick={()=>markAsDone(todo.id)}> Mark As Done</button>
                            </li>
                    ))
                 }
             </ul>
                <button onClick={markAllAsDone}>Mark All As Done</button> 
                
        </div>
    )
}
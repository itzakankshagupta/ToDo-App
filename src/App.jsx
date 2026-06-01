import { useState,useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
	
	// let arr = [];
  let [arr,setArr] = useState([]);
  let [task,setTask] = useState("");

  let handleSubmit = (event)=>
  {
    event.preventDefault();
    if(task.trim() === "")
    {
      alert("Cannot be empty");
      setTask("");
      document.getElementById("text").focus
      return;
    }
    setArr([...arr,task]);
    setTask("");
  }

  let handleChange = (event)=>
  {
    setTask(event.target.value);
  }

let handleClick = (index)=>
{
  setArr(arr.filter((ele,i)=> index !== i));
}

  return (
    <div className="container">
        <h2>To Do App</h2>
      
        <form onSubmit={()=>handleSubmit(event)}>
          <input type='text' onChange={()=>handleChange(event)} id='text' value={task}/>
          <button type='submit' className='add-btn'>Submit</button>
        </form>
        <div className='bottom'>
          {arr.map(
            (str,index)=>
                <div className='card' key= {index}> 
                    <strong>{str}</strong>
                    <button onClick={()=>handleClick(index)} className='delete-btn'>Delete</button>
                </div>          
            )}
        </div>

    </div>
  )
}

export default App

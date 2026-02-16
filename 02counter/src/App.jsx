import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
//use state can take any param,but it returns 2 things in the array format
let [counter,setCounter]=useState(15);//counter is the variable and the setCounter is the function 
//responsible for controlling the counter variable
//let counter=5;
const addValue=()=>{
  counter=counter+1;
  if(counter>20){
    counter=20;
  }
  setCounter(counter);//this will update the counter variable and also update the UI  
  console.log(counter);
}
const removeValue=()=>{
  counter=counter-1;
  if(counter<0){
    counter=0;
  }
  setCounter(counter);
  console.log(counter);
}
  //so the main use of react is when an variable is updated 
//then in all the places where it has been used it also get updated
//So react controls the UI updation
//and for that reaction we use hooks in react,imported from {use state},where {use state} is a hook
//which doesnt update but propagate the update in the UI
  return (
    <>
      <h1>chai aur react</h1>
      <h2>Counter value: {counter}</h2>
      <button onClick={addValue}>Increment</button>
<br/>
      <button onClick={removeValue}>Decrement</button>
    </>
  )
}

export default App

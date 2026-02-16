import { useState,useCallback,useEffect,useRef } from 'react'
import './App.css'
//to use the copy button used below we will use another hook called useRef

function App() {
  const [length, setLength] = useState(8)
const[numberAllowed, setNumberAllowed] = useState(false)
const[charAllowed, setCharAllowed] = useState(false)
const[password, setPassword] = useState("")
//useRef hook
const passwordRef=useRef(null)
  //we will use a hook useCallback that lets us cache(cache ~~ memory) a function definition between re-renders
  const passwordGenerator=useCallback(()=>{//useCallback memorises the function working and re renders when the dependencies changes
    let pass=""
    let string="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if(charAllowed){
      string+="!@#$%^&*()_+"
    }
    if(numberAllowed){
      string+="0123456789"
    }
    for(let i=0;i<length;i++){
      let char=Math.floor(Math.random()*string.length)
      pass+=string[char]
    }
    setPassword(pass)
    
    
  },//here why did we take setPassword??
  //we may or may not take setPassword but by taking setPassword we ensure optimisation
    [length,numberAllowed,charAllowed,setPassword])
    //copy function
    const copyToClipBoard=useCallback(()=>{
      //passwordRef.current.select() is used to select the text in the input field that is referenced by passwordRef. This allows us to copy the selected text to the clipboard using window.navigator.clipboard.writeText(password). The password variable contains the generated password that we want to copy.
      // also can use passwordRef.current?.setSelectionRange(0,password.length) instead of passwordRef.current.select() to select the text in the input field. This method allows us to specify the start and end positions of the selection, which can be useful if we want to select only a portion of the text.
      passwordRef.current.select()
      window.navigator.clipboard.writeText(password)
    },
    [password])

  //syntax: const cachedFn=useCallback(fn, deps) |||| what are dependencies here ?? dependencies are the variables that are used inside the function and can change over time. if any of these dependencies change, the cached function will be re-created with the new values of the dependencies.
  //they are kind of array of variables ,so in useCallback(Function,dependencies)  will pass,dependencies get passed as array
//what is the function of useEffect here??
// useEffect is a hook in React that allows to perform side effects in function component like fetching data from an API,updating the document
         
  useEffect(()=>{//useEffect is a hook which is used to invoke a function when a life cycle event is triggered like component mounts,component updates or component unmounts
  passwordGenerator()
},[length,numberAllowed,charAllowed,passwordGenerator])
  return (
    <>
    <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 my-8 text-orange-500 bg-gray-800'>
      <div className='flex shadow rounded-lg overflow-hidden mb-4'>
        <input type="text" 
        value={password}
        placeholder='Your password will appear here'
        readOnly
        ref={passwordRef}
        className='w-full px-4 py-2 text-white bg-gray-900 font-semibold focus:outline-none'
        />
        <button onClick={copyToClipBoard}className='bg-orange-500 text-white px-4 py-2 font-semibold focus:outline-none'>copy</button>
      </div>
      <div className='mb-4'>
        <label className='block text-gray-300 mb-2'>Password Length: {length}</label>
        <input type="range" 
        min={8}
        max={20}
        value={length}
        onChange={(e)=>setLength(Number(e.target.value))}
        className='w-full'>
</input>
<label > LENGTH: {length}</label>
      </div>
<div className='mb-4'>
  <label className='block text-gray-300 mb-2'>
    <input type="checkbox"
    checked={numberAllowed}
    onChange={(e)=>setNumberAllowed(e.target.checked)}
    className='mr-2'
    />
    Include Numbers
  </label>
  <label className='block text-gray-300 mb-2'>
    <input type="checkbox"
    checked={charAllowed}
    onChange={(e)=>setCharAllowed(e.target.checked)}
    className='mr-2'
    />
    Include Special Characters
  </label>
</div>

   </div> </>
  )
}

export default App

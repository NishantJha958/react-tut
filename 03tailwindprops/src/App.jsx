import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from './components/card'
function App() {
  const [count, setCount] = useState(0)
let myObj={
 username:"nisha",
  age:22

}
  return (
    <>
     <h1>tailwind test</h1>
      <Card username="NJ"/>
      <Card username="PP"/>
    </>
  )
}

export default App

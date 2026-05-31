import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [mala, setMala] = useState(0)

  if(count > 108)
  {
    setCount(0)
    setMala(mala + 1)
  }

  return (
    <>
    
      <h1>NAAM-JAAP COUNTER</h1>
      <br />
      <h3>COUNT: {count}</h3>
      <h3>MALA: {mala}</h3>

      <button onClick={() => setCount(count + 1)}>COUNT</button>
      <br />
      <br />
      <button onClick={() => {setCount(0);setMala(0)}}>Reset</button>

    </>
  )
  
}

export default App

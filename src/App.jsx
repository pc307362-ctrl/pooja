import React, { useState } from 'react'
function App() {
  let [count,setcount]=useState(0)
  function a() {
    setcount(count+1)
  }
  function b(){
     setcount(count-1)
     }
  function c(){
     setcount(0) 
     }
  return (
    <div>
      <h1>{count}</h1>
      <button onClick={(a)}>+</button>
      <button onClick={(b)}>-</button>
      <button onClick={(c)}>Reset</button>
    </div>
  )
}

export default App
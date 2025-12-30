import React, { useState } from 'react'

function Form() {
    const [name, setName] = useState("");
  return (
      <div>
          <input type="text" placeholder="enter your name" onChange={(e) => setName(e.target.value)}></input>
          <h1>Hello,{name}</h1>
    </div>
  )
}

export default Form
import React, { useState } from 'react'

function Toggle() {
    const [show, setShow] = useState(true);
  return (
      <div>
          <button onClick={() => setShow(!show)}>{show ? "Welcome user 😊" : "Please login 😒"}</button>

    </div>
  )
}

export default Toggle 
import React from 'react'

function Notify() {
    const ifTrue = true;
  return (
      <div>
          {ifTrue && <p>You are notified</p>}
    </div>
  )
}

export default Notify
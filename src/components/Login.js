import React from 'react'

function Login() {
    const isLoggedIn = false;
  return (
      <div>
          {isLoggedIn ? "welcomes you" : "Plaese login"}
    </div>
  )
}

export default Login
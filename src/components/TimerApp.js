import React, { useState } from 'react'


function TimerApp() {
    const [sec, setSec] = useState(0);
    const [running, setRunning] = useState(false);

    useEffect(() =>
    {
        let timer;
        
    }

    );
  return (
      <div>
          <h2>TimerApp</h2>
          <p>0 Seconds</p>
          <button>Start</button>
          <button>Stop</button>
          <button>Reset</button>
      </div>
      
  )
}

export default TimerApp
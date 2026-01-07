import './App.css';
import News from './components/News';
import { useState } from 'react';

function App() {
  //Creating a state to store the selected category
  const[category,setCategory]=useState("general")
  const theme={
    backgroundColor:"#f1e312ff",
    padding:"10px",
    borderRadius:"5px",
    border:"none",
    cursor:"pointer",
    margin:"10px",
  }
  return (
    <div className="App">
     <h1>News Application</h1>
     <button style={theme} onClick={()=>setCategory("general")}>General</button>
     <button style={theme} onClick={()=>setCategory("technology")}>Technology</button>
     <button style={theme} onClick={()=>setCategory("sports")}>Sports</button>
     <button style={theme} onClick={()=>setCategory("entertainment")}>Entertainment</button>
     <button style={theme} onClick={()=>setCategory("business")}>Business</button>
     <News category={category}/>
    </div>
  );
}

export default App;
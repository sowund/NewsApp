import './App.css';
import { useState } from 'react';
// import Home from './components/Home';
// import About from './components/About';
// import Student from './components/Student';
// import Counter from './components/Counter';
// import Login from './components/Login';
// import Notify from './components/Notify';
// import Toggle from './components/Toggle';
// import Form from './components/Form';
// import Throwtoggle from './components/Throwtoggle';
// import TimerApp from './components/TimerApp';
import News from './components/News';
function App() {
  //Create a tate to store the selected category
  const [category,setCategory] = useState("general");
  return (
    <div className="App">
      <h1>News Application</h1>
      <button onClick={()=>setCategory("general")}>General</button>
      <button onClick={()=>setCategory("technology")}>Technology</button>
      <button onClick={() => setCategory("sports")}> Sports</button>
      <button onClick={() => setCategory("health")}> Health</button>
      <button onClick={() => setCategory("science")}>Science</button>
      <button onClick={() => setCategory("business")}>Business</button>
      <button onClick={() => setCategory("entertainment")}>Entertainment</button>
      {/* <Home />
      <About />
      <Student/> */}
      {/* <Counter />
      <Login />
      <Notify />
      <Toggle />
      <Form />
      <Throwtoggle />
    ,  <TimerApp/> */}
      <News category={category} />
    </div>
    
    
      

  );
}

export default App;

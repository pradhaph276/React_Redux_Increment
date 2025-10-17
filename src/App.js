import { useState } from 'react';
import './App.css';


function App() {

  const [weather,setWeather]=useState("")


const handleshow=()=>{

  setWeather("Now weather is Hot")

}

  return (
    <div className="App">

      <button className='hover-btn' onClick={handleshow}>Show me the weather</button>
   <p>{weather}</p>

    </div>
  );
}

export default App;

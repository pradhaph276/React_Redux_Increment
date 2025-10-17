import './App.css';
import { useDispatch, useSelector } from 'react-redux';
import { decrement, increment } from './counterSlice';


function App() {

   const dispatch = useDispatch();
     const value = useSelector((state) => state.counter.value);


  return (
    <div className="App">
      <button onClick={() => dispatch(increment())}>Increment</button>
      <button onClick={() => dispatch(decrement())}>Decrement</button>

         <h3>Value: {value}</h3>

    </div>
  );
}

export default App;

import {useState} from 'react';
import './User.css';

function App(){
  let[count,updateCount]=useState(0)
  let stock=10;
  return (
    <div className="wrapper">
      <button className='minus' disabled={count===0} onClick={()=>{
        if(count>0){
          updateCount(count - 1)
        }
      }}>-</button>
      <p>{count}</p>
      <button className='plus' disabled={count===stock} onClick={()=>{
        if(count < stock){
          updateCount(count + 1)
        }
      }}>+</button>


    </div>
  )
}
export default App


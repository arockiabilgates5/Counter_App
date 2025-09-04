import React, { useState } from 'react'

function Counter() {
// Syntax for State
const[count, setCount] = useState(0);

//Increment Function
// const increment = () =>{
//     setCount(count + 1);
// }
// const decrement = () =>{
//     if(count > 0){
//         setCount(count - 1);
//     }
// } 
  return (
    <div style={{display: 'flex'}}>
        
        <button style={{borderRadius: '10px'}} onClick={() => {if(count > 0){setCount(count - 1)}}}>-</button>
        <form>
            <input style={{width: '30px'}} type='number' value={count} />
        </form>
        <button style={{borderRadius: '10px'}} onClick={() => setCount(count + 1)}>+</button>
        
    </div>
  )
}

export default Counter

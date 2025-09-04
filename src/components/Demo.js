import React, { useEffect, useState } from 'react'

function Demo() {

    //State Variable to store the user's name
    const[name, setName] = useState('');

    //useEffect runs once component loads
    useEffect( () => {
        const saved = localStorage.getItem('name');
        //If name found update in state
        if(saved) setName(saved);
    }, []);

    const handleChange = (e) =>{
        //Target value is new updated name
        //Update state with new name
        setName(e.target.value);
        
        //Also save name in local storage so it's remembered later
        localStorage.setItem('name', e.target.value);
    }
  return (
    <div >
      <input type='text' placeholder='Enter your name' value={name} onChange={handleChange} />
        <p>Hello, {name || 'Stranger'}</p>
    </div>
    )
}

export default Demo

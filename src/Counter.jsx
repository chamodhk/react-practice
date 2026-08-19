import React, {useState} from 'react';

function Counter () {
    const [count, setCounter] = useState(0);

    const increment = () => {
        setCounter(count + 1);
    };

    const decrement = () => {
        setCounter(count - 1)
    };

    const reset = () => {
        setCounter(0);
    };


    return (
        <div className='counter-container'>
            <p className='count-display'> {count} </p>
            <div className='counter-buttons'>
            <button className='counter-button' onClick={decrement}>Decrement</button>
            <button className='counter-button' onClick={increment}>Increment</button>
            <button className='counter-button' onClick={reset}>Reset</button>
            </div>

        </div>
    )
}

export default Counter;
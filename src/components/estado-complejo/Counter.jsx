
import { useReducer } from "react";

function Counter() {
    
    const [count, setCount] = useReducer((state, action) => {
        switch (action) {
            case 'increment':
                return state + 1;
            case 'decrement':
                return state - 1;
            case 'reset':
                return 0;
            default:
                return state;
        }
    }, 0);



    return (
        <div>
            <h1>Estado Complejo - useReducer</h1>
            <p>Count: {count}</p>
            <button onClick={() => setCount('increment')}>Increment</button>
            <button onClick={() => setCount('decrement')}>Decrement</button>
            <button onClick={() => setCount('reset')}>Reset</button>
        </div>
    );
}

export default Counter;
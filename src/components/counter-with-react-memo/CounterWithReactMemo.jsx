import React, { useCallback, useMemo, useState } from "react";

const Child = React.memo(({ counter }) =>{
    console.log('Child rendered');
    return (
        <div>
            <p>Child: {counter}</p>
        </div>
    );
});

function ExpensiveCalculation({number}) {
    console.log('ExpensiveCalculation rendered');
    const result = useMemo(() => {
        return number * 2;
    }, [number]);
    return (
        <div>
            <p>ExpensiveCalculation: {result}</p>
        </div>
    );
}

const CounterWithReactMemo = () =>{
    console.log('CounterWithReactMemo rendered');
    const [counter, setCounter] = useState(0);

    const increment = useCallback(() => {
        setCounter(prev => prev + 1);
    }, []);

    return (
        <div>
            <p>Counter: {counter}</p>
            <button onClick={() => setCounter(prev => prev + 1)}>Increment</button>
            <Child counter={counter} />
            <ExpensiveCalculation number={counter} />
        </div>
    );

}

export default CounterWithReactMemo;
import useCounter from "../hooks/useCounter";

function CounterWithCustomHook() {
  const { count, increment, decrement, reset } = useCounter(10);
  return (
    <div>
      <p>Counter with custom hook ------</p>
      <p>Contador: {count}</p>
      <button onClick={increment}>Increment</button>
      <button onClick={decrement}>Decrement</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}

export default CounterWithCustomHook;
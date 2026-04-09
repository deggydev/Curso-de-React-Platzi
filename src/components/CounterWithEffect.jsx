import { useEffect, useState } from "react";

function CounterWithEffect() {
    const [count, setCount] = useState(0);

    useEffect(() => {
        console.log("Contador actualizado:", count);
    }, [count]);
    
    return (
        <div>
            <p>para que sirve el useEffect? - Se ejecuta después de cada renderizado del componente</p>
            <h2>Contador con Effect</h2>
            <p>Contador: {count}</p>
            <button onClick={() => setCount(count + 1)}>Incrementar</button>
            <button onClick={() => setCount(count - 1)}>Decrementar</button>
        </div>
    );
}

export default CounterWithEffect;
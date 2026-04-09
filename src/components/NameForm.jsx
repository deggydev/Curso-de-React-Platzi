import { useState } from "react";

function NameForm() {
    const [nombre, setNombre] = useState("");
    const [apellido, setApellido] = useState("");
    
    return (
        <form>
            <input 
            type="text" 
            value = {nombre}
            onChange={(e) => setNombre(e.target.value)}
            />
            <input 
            type="text" 
            value = {apellido}
            onChange={(e) => setApellido(e.target.value)}
            />
            <p>Hola, {nombre || "Visitante"} {apellido || ""}</p>
        </form>
    );
}

export default NameForm;
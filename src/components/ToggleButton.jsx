import { useState } from "react";

function ToggleButton() {
    const [esActivo, setEsActivo] = useState(false);

    return (
        <>
        <div>
            <input type="checkbox" checked={esActivo} onChange={() => setEsActivo(!esActivo)} />
            <button 
                disabled={esActivo}
                onClick={() => console.log("Click 📖📖📖")}
            >
                    {esActivo ? "Inactivo 🎅" : "Activo 😎"}
            </button>
        </div>
        </>
    );
}

export default ToggleButton;
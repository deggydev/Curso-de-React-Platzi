function StaticComponent() {
    const name = ["manzana", "banana", "naranja"];



    return (
        <div>
            <h1>Lista de frutas</h1>
            <ul>
                {name.map((item, index) => (
                    <li key={index}>{item}</li>
                ))}
            </ul>
        </div>
    );
};

export default StaticComponent;
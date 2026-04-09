import { useEffect, useState } from "react";

function UserList() {

    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        const fetchUsers = async () =>{
            try {
                setLoading(true);
                const response = await fetch('https://jsonplaceholder.typicode.com/users')
                if(!response.ok) {
                    throw new Error('Error al cargar los usuarios');
                }
                const data = await response.json()
                setUsers(data)
            } catch (error) {
                setError(error);
            }finally {
                setLoading(false);
            }
        }
        fetchUsers();
    },[]);

    if(loading) {
        return <div>Cargando...</div>;
    }
    if(error) {
        return <div>Error: {error}</div>;
    }

    return (
        <div>
            <h1>Lista de Usuarios</h1>
            <ul>
                {users.map(user => (
                    <li key={user.id}> {user.name} - <span>{user.address.city}</span></li>
                ))}
            </ul>

        </div>
    );
};

export default UserList;
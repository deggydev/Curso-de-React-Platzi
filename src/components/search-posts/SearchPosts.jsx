import { useEffect, useState } from "react";



function SearchPosts() {
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [posts, setPosts] = useState([]);
    useEffect(() => {
        const fetchUsers = async () =>{
            try {
                setLoading(true);
                const response = await fetch(`https://jsonplaceholder.typicode.com/posts?title_like=${search}`)
                if(!response.ok) {
                    throw new Error('Error al cargar los usuarios');
                }
                const data = await response.json()
                setPosts(data)
            } catch (error) {
                setError(error);
            }finally {
                setLoading(false);
            }
        }
        fetchUsers();
    },[search]);


    if(loading) {
        return <div>Cargando...</div>;
    }
    if(error) {
        return <div>Error: {error}</div>;
    }

    return (
        <div>
            <label htmlFor="search">Buscar Posts</label>
            <input id="search" type="text" value={search} onChange={(e) => setSearch(e.target.value)} />
            <h1>Lista de Posts</h1>
            <ul>
                {posts.map(post => (
                    <li key={post.id}> {post.title}</li>
                ))}
            </ul>

        </div>
    );
}

export default SearchPosts;
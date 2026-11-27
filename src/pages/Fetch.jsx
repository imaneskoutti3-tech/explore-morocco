import { useState, useEffect } from "react";

function Fetch() {
    const [posts, setPosts] = useState([]);

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/posts")
            .then((res) => res.json())
            .then((data) => setPosts(data))
            
    }, []); 

    return (
        <div>
            {posts.map(post => {
                return (
                    <div key={post.id}>
                        <h3>title: {post.title}</h3> 
                        <p>body: {post.body}</p>
                    </div>
                )
            })}
        </div> 
    );
}

export default Fetch;
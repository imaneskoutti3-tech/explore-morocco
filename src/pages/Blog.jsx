
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Blog() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);

   useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
        .then(res => res.json())
        .then(data => {
            setPosts(data.slice(0, 9));
            setLoading(false);
        });
}, []);

    if (loading) return <h2>Loading posts...</h2>;

    return (
        <main className="blog-page">
            <h1>Our Blog</h1>
            <p>Discover stories and travel tips about Morocco.</p>

            <div className="blog-grid">
                {posts.map(post => (
                    <article className="blog-card" key={post.id}>
                        

                        <div className="blog-info">
                            <h3>{post.title}</h3>
                            <p>{post.body.substring(0, 100)}...</p>

                            <Link to={`/blog/${post.id}`} className="read-more">
                                Read More
                            </Link>
                        </div>
                    </article>
                ))}
            </div>
        </main>
    );
}

export default Blog;

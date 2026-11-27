
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

function SingleBlog() {
    const { id } = useParams();
    const [post, setPost] = useState(null);
    const [loading, setLoading] = useState(true);

    
useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
        .then(res => res.json())
        .then(data => {
            setPost(data);
            setLoading(false);
        });
}, [id]);


    if (loading) return <h2>Loading...</h2>;

    if (!post) return <h2>Post not found</h2>;

    return (
        <main className="single-blog">
            

            <h1>{post.title}</h1>

            <p>{post.body}</p>

            <Link to="/blog" className="back-button">
                Back to Blog
            </Link>
        </main>
    );
}

export default SingleBlog;

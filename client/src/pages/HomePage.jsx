import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../services/api';

export default function HomePage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/posts')
      .then(res => {
        setPosts(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to load posts:', err);
        setLoading(false);
      });
  }, []);

  if (loading) return <div><p>Loading posts...</p></div>;

  return (
    <div>
      <h1>Blog Posts</h1>
      <button onClick={() => navigate('/new')}>Create New Post</button>
      <div>
        {posts.length === 0 ? (
          <p>No posts yet.</p>
        ) : (
          posts.map(post => (
            <div key={post._id} style={{ border: '1px solid #ccc', padding: '10px', margin: '10px 0' }}>
              <h3>{post.title}</h3>
              <p>{post.body.substring(0, 100)}...</p>
              <button onClick={() => navigate(`/posts/${post._id}`)}>Read More</button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

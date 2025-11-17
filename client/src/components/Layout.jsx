import { Link, useNavigate } from 'react-router-dom';


export default function Layout({ children }) {
  const navigate = useNavigate();
  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: 16 }}>
      <nav style={{ display: 'flex', gap: 12, marginBottom: 16 }}>
        <Link to="/">Home</Link>
        <Link to="/new">New Post</Link>
        <button onClick={() => navigate(0)} style={{ marginLeft: 'auto' }}>
          Refresh
        </button>
      </nav>
      <main>{children}</main>
    </div>
  );
}

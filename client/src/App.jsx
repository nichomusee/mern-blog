import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import NewPostPage from './pages/NewPostPage';
import PostPage from './pages/PostPage';
import EditPostPage from './pages/EditPostPage';

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/new" element={<NewPostPage />} />
      <Route path="/posts/:id" element={<PostPage />} />
      <Route path="/edit/:id" element={<EditPostPage />} />
    </Routes>
  );
}

export default App;

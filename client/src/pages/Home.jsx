
import { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import PostCard from '../components/PostCard';
import { getPosts } from '../services/api';
import { AuthContext } from '../context/authContext';
import './Home.css';

const Home = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Search states
  const [search, setSearch] = useState('');
  const [activeSearch, setActiveSearch] = useState('');

  const { user } = useContext(AuthContext);

  // Debounce search input by 300 milliseconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setActiveSearch(search.trim());
    }, 300);

    return () => {
      clearTimeout(timer);
    };
  }, [search]);

  // Fetch posts when the active search changes
  useEffect(() => {
    let ignore = false;

    const fetchPosts = async () => {
      try {
        setLoading(true);
        setError(null);

        const data = await getPosts(activeSearch);

        if (!ignore) {
          setPosts(data);
        }
      } catch (err) {
        if (!ignore) {
          setError(
            'Failed to load posts. Make sure the backend server is running.'
          );
          console.error(err);
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    fetchPosts();

    return () => {
      ignore = true;
    };
  }, [activeSearch]);

  // Submit search immediately
  const handleSearch = (event) => {
    event.preventDefault();
    setActiveSearch(search.trim());
  };

  // Clear search and show all posts
  const handleClear = () => {
    setSearch('');
    setActiveSearch('');
  };

  return (
    <div className="container">
      <div className="home-header">
        <h1>Recent Posts</h1>

        {user ? (
          <Link to="/posts/create" className="create-post-button">
            Create New Post
          </Link>
        ) : (
          <p className="auth-message">
            <Link to="/login">Login</Link> or{' '}
            <Link to="/register">register</Link> to create posts.
          </p>
        )}
      </div>

      {/* Search form */}
      <form className="search-form" onSubmit={handleSearch}>
        <input
          type="search"
          className="search-input"
          placeholder="Search posts by title or content..."
          aria-label="Search posts"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <button type="submit" className="search-button">
          Search
        </button>

        <button
          type="button"
          className="clear-search-button"
          onClick={handleClear}
        >
          Clear
        </button>
      </form>

      {/* Loading and error messages */}
      {loading ? (
        <div className="loading">Loading posts...</div>
      ) : error ? (
        <div className="error">{error}</div>
      ) : (
        <>
          {/* Search results count */}
          <div className="search-results" aria-live="polite">
            {activeSearch ? (
              <p>
                Found {posts.length}{' '}
                {posts.length === 1 ? 'post' : 'posts'} for "
                {activeSearch}"
              </p>
            ) : (
              <p>
                Showing {posts.length}{' '}
                {posts.length === 1 ? 'post' : 'posts'}
              </p>
            )}
          </div>

          {/* Display posts or empty results */}
          {posts.length === 0 ? (
            <div className="no-posts">
              {activeSearch ? (
                <p>
                  No posts found. Try a different search keyword.
                </p>
              ) : (
                <p>No posts yet. Check back later!</p>
              )}
            </div>
          ) : (
            <div className="posts-list">
              {posts.map((post) => (
                <PostCard key={post._id} post={post} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Home;

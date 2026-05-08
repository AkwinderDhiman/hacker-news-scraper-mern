import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast, { Toaster } from 'react-hot-toast';
import './Bookmarks.css';

const Bookmarks = () => {
  const [bookmarks, setBookmarks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const { token, logout } = useAuth();
  const navigate = useNavigate();

  const fetchBookmarks = async (pageNum) => {
    try {
      setLoading(true);
      const response = await fetch(`http://localhost:5000/api/stories/user/bookmarks?page=${pageNum}&limit=10`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error('Failed to fetch bookmarks');
      }

      const data = await response.json();
      setBookmarks(data.bookmarks);
      setTotalPages(data.pagination.pages);
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookmarks(page);
  }, [page, token]);

  const handleRemoveBookmark = async (storyId) => {
    try {
      const response = await fetch(`http://localhost:5000/api/stories/${storyId}/bookmark`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error('Failed to remove bookmark');
      }

      toast.success('Bookmark removed!');
      fetchBookmarks(page);
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
    toast.success('Logged out successfully');
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (loading && bookmarks.length === 0) {
    return (
      <div className="bookmarks-container">
        <div className="loading">Loading bookmarks...</div>
      </div>
    );
  }

  return (
    <div className="bookmarks-container">
      <Toaster />
      
      <div className="bookmarks-header">
        <div className="header-content">
          <h1>📑 My Bookmarks</h1>
          <div className="header-actions">
            <button className="btn btn-secondary" onClick={() => navigate('/stories')}>
              ← Back to Stories
            </button>
            <button className="btn btn-logout" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </div>
      </div>

      {error && (
        <div className="error-message">
          <p>{error}</p>
        </div>
      )}

      <div className="bookmarks-list">
        {bookmarks.map((story) => (
          <div key={story._id} className="bookmark-card">
            <div className="bookmark-content">
              <h3>
                <a href={story.url} target="_blank" rel="noopener noreferrer">
                  {story.title}
                </a>
              </h3>
              <p className="story-meta">
                <span className="points">👍 {story.points} points</span>
                <span className="author">👤 {story.author}</span>
                <span className="time">🕐 {formatDate(story.postedAt)}</span>
              </p>
            </div>
            <button
              className="remove-btn"
              onClick={() => handleRemoveBookmark(story._id)}
              title="Remove bookmark"
            >
              ✕
            </button>
          </div>
        ))}
      </div>

      {bookmarks.length === 0 && !loading && (
        <div className="no-bookmarks">
          <p>📚 No bookmarks yet. Start bookmarking stories!</p>
        </div>
      )}

      {totalPages > 1 && (
        <div className="pagination">
          <button
            onClick={() => setPage(prev => Math.max(1, prev - 1))}
            disabled={page === 1}
            className="btn btn-sm"
          >
            ← Previous
          </button>
          <span className="page-info">
            Page {page} of {totalPages}
          </span>
          <button
            onClick={() => setPage(prev => Math.min(totalPages, prev + 1))}
            disabled={page === totalPages}
            className="btn btn-sm"
          >
            Next →
          </button>
        </div>
      )}
    </div>
  );
};

export default Bookmarks;

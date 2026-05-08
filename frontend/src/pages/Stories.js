import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast, { Toaster } from 'react-hot-toast';
import './Stories.css';

const Stories = () => {
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [bookmarkedIds, setBookmarkedIds] = useState(new Set());
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const { token, logout } = useAuth();
  const navigate = useNavigate();

  const fetchStories = async (pageNum) => {
    try {
      setLoading(true);
      const response = await fetch(`http://localhost:5000/api/stories?page=${pageNum}&limit=10`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error('Failed to fetch stories');
      }

      const data = await response.json();
      setStories(data.stories);
      setTotalPages(data.pagination.pages);
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  const fetchBookmarks = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/stories/user/bookmarks', {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        const bookmarkIds = new Set(data.bookmarks.map(b => b._id));
        setBookmarkedIds(bookmarkIds);
      }
    } catch (err) {
      console.error('Error fetching bookmarks:', err);
    }
  };

  useEffect(() => {
    fetchStories(page);
    fetchBookmarks();
  }, [page, token]);

  const handleBookmarkToggle = async (storyId) => {
    try {
      const response = await fetch(`http://localhost:5000/api/stories/${storyId}/bookmark`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error('Failed to update bookmark');
      }

      const data = await response.json();
      if (data.bookmarked) {
        setBookmarkedIds(prev => new Set([...prev, storyId]));
        toast.success('Story bookmarked!');
      } else {
        setBookmarkedIds(prev => {
          const newSet = new Set(prev);
          newSet.delete(storyId);
          return newSet;
        });
        toast.success('Bookmark removed!');
      }
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
    toast.success('Logged out successfully');
  };

  const handleScrape = async () => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:5000/api/scrape', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error('Failed to scrape stories');
      }

      toast.success('Stories scraped successfully!');
      fetchStories(1);
      setPage(1);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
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

  if (loading && stories.length === 0) {
    return (
      <div className="stories-container">
        <div className="loading">Loading stories...</div>
      </div>
    );
  }

  return (
    <div className="stories-container">
      <Toaster />
      
      <div className="stories-header">
        <div className="header-content">
          <h1>Hacker News Stories</h1>
          <div className="header-actions">
            <button className="btn btn-primary" onClick={handleScrape} disabled={loading}>
              {loading ? 'Scraping...' : 'Refresh Stories'}
            </button>
            <button className="btn btn-secondary" onClick={() => navigate('/bookmarks')}>
              📑 Bookmarks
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

      <div className="stories-list">
        {stories.map((story) => (
          <div key={story._id} className="story-card">
            <div className="story-content">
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
              className={`bookmark-btn ${bookmarkedIds.has(story._id) ? 'bookmarked' : ''}`}
              onClick={() => handleBookmarkToggle(story._id)}
              title={bookmarkedIds.has(story._id) ? 'Remove bookmark' : 'Add bookmark'}
            >
              {bookmarkedIds.has(story._id) ? '⭐' : '☆'}
            </button>
          </div>
        ))}
      </div>

      {stories.length === 0 && !loading && (
        <div className="no-stories">
          <p>No stories found. Try refreshing!</p>
        </div>
      )}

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
    </div>
  );
};

export default Stories;

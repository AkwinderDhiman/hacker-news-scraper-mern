const express = require('express');
const router = express.Router();
const storyController = require('../Controllers/story.controller');
const verifyToken = require('../middleware/authMiddleware');

// Public routes
router.get('/', storyController.getAllStories);
router.get('/:id', storyController.getStoryById);

// Protected routes (require authentication)
router.post('/:id/bookmark', verifyToken, storyController.toggleBookmark);
router.get('/user/bookmarks', verifyToken, storyController.getBookmarkedStories);

module.exports = router;

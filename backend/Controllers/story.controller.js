const Story = require('../Models/story.model');
const User = require('../Models/user.model');

// Get all stories sorted by points (descending)
exports.getAllStories = async (req, res) => {
    try {
        const { page = 1, limit = 10 } = req.query;
        const skip = (page - 1) * limit;

        const stories = await Story.find()
            .sort({ points: -1 })
            .skip(skip)
            .limit(parseInt(limit));

        const total = await Story.countDocuments();

        res.status(200).json({
            stories,
            pagination: {
                total,
                page: parseInt(page),
                limit: parseInt(limit),
                pages: Math.ceil(total / limit)
            }
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get a single story by ID
exports.getStoryById = async (req, res) => {
    try {
        const { id } = req.params;
        const story = await Story.findById(id);

        if (!story) {
            return res.status(404).json({ message: 'Story not found' });
        }

        res.status(200).json(story);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Toggle bookmark for a story
exports.toggleBookmark = async (req, res) => {
    try {
        const { id } = req.params;
        const userEmail = req.user.email;

        // Verify story exists
        const story = await Story.findById(id);
        if (!story) {
            return res.status(404).json({ message: 'Story not found' });
        }

        // Find user
        const user = await User.findOne({ email: userEmail });
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        // Check if story is already bookmarked
        const isBookmarked = user.bookmarks.includes(id);

        if (isBookmarked) {
            // Remove bookmark
            user.bookmarks = user.bookmarks.filter(bookmark => !bookmark.equals(id));
            await user.save();
            return res.status(200).json({ message: 'Bookmark removed', bookmarked: false });
        } else {
            // Add bookmark
            user.bookmarks.push(id);
            await user.save();
            return res.status(200).json({ message: 'Bookmark added', bookmarked: true });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get user's bookmarked stories
exports.getBookmarkedStories = async (req, res) => {
    try {
        const { page = 1, limit = 10 } = req.query;
        const userEmail = req.user.email;

        const user = await User.findOne({ email: userEmail })
            .populate({
                path: 'bookmarks',
                model: 'Story',
                options: {
                    skip: (page - 1) * limit,
                    limit: parseInt(limit),
                    sort: { points: -1 }
                }
            });

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        const total = user.bookmarks.length;

        res.status(200).json({
            bookmarks: user.bookmarks,
            pagination: {
                total,
                page: parseInt(page),
                limit: parseInt(limit),
                pages: Math.ceil(total / limit)
            }
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

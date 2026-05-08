const dotenv = require('dotenv');
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const { scrapeTopStories } = require('./services/scraper');

dotenv.config();

const app = express();

// CORS configuration
app.use(cors({
    origin: 'http://localhost:3000',
    credentials: true
}));

app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('Connected to MongoDB');
    })
    .catch((err) => {
        console.error('Error connecting to MongoDB:', err);
    });

// Routes
const authRoutes = require("./Routes/auth.routes");
const storyRoutes = require("./Routes/story.routes");

app.use("/api/auth", authRoutes);
app.use("/api/stories", storyRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.status(200).json({ message: 'Server is running' });
});

// Manual scrape endpoint
app.post('/api/scrape', async (req, res) => {
    try {
        const stories = await scrapeTopStories();
        res.status(200).json({
            message: 'Scraping completed successfully',
            count: stories.length,
            stories
        });
    } catch (error) {
        res.status(500).json({ message: 'Error scraping stories', error: error.message });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, async () => {
    console.log(`Server is running on port ${PORT}`);
    
    // Run scraper on server start
    try {
        console.log('Running initial scrape on server startup...');
        await scrapeTopStories();
        console.log('Initial scrape completed');
    } catch (error) {
        console.error('Error running initial scrape:', error.message);
    }
});
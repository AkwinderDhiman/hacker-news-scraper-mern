const Story = require('../Models/story.model');

const HACKER_NEWS_API = 'https://hacker-news.firebaseio.com/v0';

// Function to get story details from Hacker News API
const getStoryDetails = async (storyId) => {
    try {
        const response = await fetch(`${HACKER_NEWS_API}/item/${storyId}.json`);
        if (!response.ok) {
            throw new Error(`Failed to fetch story ${storyId}`);
        }
        return await response.json();
    } catch (error) {
        console.error(`Error fetching story ${storyId}:`, error.message);
        return null;
    }
};

// Function to parse posted time from Unix timestamp
const formatPostedTime = (timestamp) => {
    return new Date(timestamp * 1000);
};

// Main scraper function
const scrapeTopStories = async () => {
    try {
        console.log('Starting Hacker News scraper...');

        // Fetch top story IDs
        const response = await fetch(`${HACKER_NEWS_API}/topstories.json`);
        if (!response.ok) {
            throw new Error('Failed to fetch top stories');
        }

        const storyIds = await response.json();
        const top10Ids = storyIds.slice(0, 10);

        console.log(`Fetching details for ${top10Ids.length} stories...`);

        const stories = [];

        for (const id of top10Ids) {
            const storyData = await getStoryDetails(id);

            if (storyData && storyData.type === 'story' && storyData.url) {
                const story = {
                    title: storyData.title,
                    url: storyData.url,
                    points: storyData.score || 0,
                    author: storyData.by || 'Unknown',
                    postedAt: formatPostedTime(storyData.time),
                    hackerId: storyData.id.toString()
                };

                stories.push(story);
            }

            // Add a small delay to avoid rate limiting
            await new Promise(resolve => setTimeout(resolve, 100));
        }

        // Clear existing stories and insert new ones
        await Story.deleteMany({});
        await Story.insertMany(stories);

        console.log(`Successfully scraped and stored ${stories.length} stories`);
        return stories;
    } catch (error) {
        console.error('Error in scrapeTopStories:', error.message);
        throw error;
    }
};

module.exports = {
    scrapeTopStories
};

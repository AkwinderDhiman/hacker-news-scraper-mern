# Hacker News Story Scraper - Full Stack MERN Application

A complete full-stack web application built with the MERN stack (MongoDB, Express, React, Node.js) that scrapes top stories from Hacker News and allows users to bookmark their favorite stories.

## Features

### 🔐 Authentication
- User registration with password validation
- JWT-based authentication
- Secure login/logout functionality
- Password requirements: minimum 8 characters, at least one uppercase letter, and one number

### 📰 Story Management
- Automatic scraping of top 10 stories from Hacker News on server startup
- Manual scrape trigger via API endpoint
- Display stories sorted by points (descending order)
- Pagination support (10 stories per page)

### ⭐ Bookmarking
- Authenticated users can bookmark/unbookmark stories
- View all bookmarked stories on a dedicated page
- Persisted bookmarks in MongoDB
- Toggle bookmarks with visual feedback

### 📱 Responsive UI
- Clean and modern interface using React
- Mobile-friendly design
- Real-time bookmark status updates
- Toast notifications for user feedback

## Project Structure

```
Demo/
├── client/                          # React Frontend
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Dialog.js
│   │   │   └── ProtectedRoute.js
│   │   ├── context/
│   │   │   └── AuthContext.js
│   │   ├── pages/
│   │   │   ├── Auth.css
│   │   │   ├── Bookmarks.js
│   │   │   ├── Bookmarks.css
│   │   │   ├── Login.js
│   │   │   ├── Signup.js
│   │   │   ├── Stories.js
│   │   │   ├── Stories.css
│   │   │   └── Dashboard.css
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.css
│   │   └── index.js
│   ├── package.json
│   └── README.md
├── Controller/                      # Route Controllers
│   ├── auth.controller.js          # Authentication logic
│   └── story.controller.js         # Story CRUD and bookmark logic
├── Model/                           # Database Models
│   ├── user.model.js               # User schema with bookmarks
│   └── story.model.js              # Story schema
├── Route/                           # API Routes
│   ├── auth.routes.js              # Authentication endpoints
│   └── story.routes.js             # Story endpoints
├── middleware/                      # Express Middleware
│   └── authMiddleware.js           # JWT verification
├── services/                        # Business Logic
│   └── scraper.js                  # Hacker News scraper
├── server.js                        # Express Server
├── package.json                     # Backend Dependencies
├── .env                             # Environment Variables
├── README.md                        # This file
└── QUICKSTART.md
```

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn package manager
- MongoDB (local or cloud instance like MongoDB Atlas)

## Installation & Setup

### 1. Clone/Setup Backend

Navigate to the project root directory:

```bash
cd Demo
```

Install backend dependencies:

```bash
npm install
```

### 2. Configure Environment Variables

Create or update `.env` file in the root directory with the following variables:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# MongoDB Configuration
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/database_name?appName=Cluster0

# JWT Configuration
JWT_SECRET=your_secret_jwt_key_here
```

**Important:** Replace the placeholder values with your actual MongoDB connection string and a secure JWT secret.

### 3. Start Backend Server

```bash
npm start
```

The server will start on `http://localhost:5000` and automatically scrape the top 10 stories from Hacker News.

### 4. Setup Frontend

Navigate to the client directory:

```bash
cd client
```

Install frontend dependencies:

```bash
npm install
```

### 5. Start Frontend Application

In the client directory:

```bash
npm start
```

The React application will start on `http://localhost:3000`

## API Endpoints

### Authentication Endpoints

- **POST** `/api/auth/register` - Register a new user
  - Body: `{ name, email, password }`
  - Response: `{ message, user, token }`

- **POST** `/api/auth/login` - Login user
  - Body: `{ email, password }`
  - Response: `{ message, user, token }`

- **POST** `/api/auth/logout` - Logout user
  - Headers: `Authorization: Bearer <token>`
  - Response: `{ message }`

### Story Endpoints

- **GET** `/api/stories` - Get all stories with pagination
  - Query: `?page=1&limit=10`
  - Response: `{ stories, pagination }`
  - Public endpoint

- **GET** `/api/stories/:id` - Get a single story by ID
  - Response: Story object
  - Public endpoint

- **POST** `/api/stories/:id/bookmark` - Toggle bookmark for a story
  - Headers: `Authorization: Bearer <token>`
  - Response: `{ message, bookmarked }`
  - Protected endpoint

- **GET** `/api/stories/user/bookmarks` - Get user's bookmarked stories
  - Query: `?page=1&limit=10`
  - Headers: `Authorization: Bearer <token>`
  - Response: `{ bookmarks, pagination }`
  - Protected endpoint

- **POST** `/api/scrape` - Manually trigger scraping
  - Headers: `Authorization: Bearer <token>` (optional)
  - Response: `{ message, count, stories }`

## How to Use

### 1. Register/Login
- Navigate to the application and create a new account or login
- Password must contain at least 8 characters, one uppercase letter, and one number

### 2. View Stories
- After login, you'll see the top 10 Hacker News stories
- Click on story titles to open them in a new tab
- Click the star icon to bookmark stories you like

### 3. Manage Bookmarks
- Click the "Bookmarks" button to view all your bookmarked stories
- Remove bookmarks by clicking the remove button
- Bookmarks are saved to your user account

### 4. Refresh Stories
- Click "Refresh Stories" to manually trigger a new scrape from Hacker News
- Stories are automatically sorted by points (highest first)

## Technology Stack

### Backend
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT (jsonwebtoken)** - Authentication
- **bcrypt** - Password hashing
- **CORS** - Cross-origin resource sharing

### Frontend
- **React** - UI library
- **React Router DOM** - Client-side routing
- **Axios** - HTTP client
- **React Hot Toast** - Notifications
- **Material-UI** - UI components (optional)

## Development Guidelines

### Code Quality
- Clean and readable code with meaningful variable names
- Proper error handling and validation
- Modular structure with separation of concerns
- No hardcoded values (use environment variables)
- No commented-out code or unused imports

### Folder Structure
- Controllers handle business logic
- Models define database schemas
- Routes define API endpoints
- Middleware handles cross-cutting concerns
- Services contain reusable functions

## Deployment

### Prerequisites for Deployment
- A MongoDB Atlas account (or other cloud MongoDB service)
- A hosting platform (Render, Railway, Vercel, etc.)

### Deploy Backend
1. Push code to GitHub repository
2. Connect to Render/Railway and link your GitHub repo
3. Set environment variables in the hosting platform
4. Deploy

### Deploy Frontend
1. Build the React app: `npm run build` in client directory
2. Deploy built files to Vercel or Netlify
3. Update API URLs to point to deployed backend

## Testing

### Manual Testing
1. Register a new account with a valid email
2. Login with credentials
3. Verify stories load and display correctly
4. Test bookmark functionality
5. Verify bookmarks persist after logout/login
6. Test pagination on both stories and bookmarks pages

### API Testing
Use tools like Postman or cURL to test API endpoints:

```bash
# Get all stories
curl http://localhost:5000/api/stories

# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@example.com","password":"Password123"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"Password123"}'
```

## Troubleshooting

### MongoDB Connection Issues
- Verify MongoDB connection string in `.env`
- Check if MongoDB service is running
- Ensure IP whitelist includes your IP address (for MongoDB Atlas)

### CORS Errors
- Verify client URL is in CORS whitelist (default: http://localhost:3000)
- Check browser console for specific error messages

### Authentication Issues
- Verify JWT_SECRET is set in `.env`
- Check token expiration (default: 7 days)
- Ensure Authorization header format: `Bearer <token>`

### Stories Not Loading
- Check if MongoDB is connected properly
- Verify Hacker News API is accessible
- Check server logs for scraper errors

## Contributing

1. Create a feature branch
2. Make your changes
3. Commit with meaningful messages
4. Push to GitHub
5. Create a pull request

## License

This project is open source and available under the MIT License.

## Support

For issues or questions, please open an issue on the GitHub repository.

### 3. Start Backend Server
```bash
node server.js
```

Backend will run on `http://localhost:5000`

## Frontend Setup

### 1. Navigate to Client Directory
```bash
cd client
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Variables
Create a `.env.local` file:
```
REACT_APP_API_URL=http://localhost:5000
```

### 4. Start Frontend
```bash
npm start
```

Frontend will open at `http://localhost:3000`

## API Endpoints

### User Authentication

#### Sign Up
```
POST /api/users
Headers: Content-Type: application/json
Body: {
  "name": "John Doe",
  "email": "john@example.com",
  "password": "Secure@123"
}
Response: {
  "user": { _id, name, email },
  "token": "jwt_token"
}
```

#### Login
```
POST /api/users/login
Headers: Content-Type: application/json
Body: {
  "email": "john@example.com",
  "password": "Secure@123"
}
Response: {
  "user": { _id, name, email },
  "token": "jwt_token"
}
```

#### Logout
```
POST /api/users/logout
Headers: Authorization: Bearer token
Response: { "message": "Logged out successfully" }
```

#### Forgot Password
```
POST /api/users/forgot-password
Headers: Content-Type: application/json
Body: {
  "email": "john@example.com"
}
Response: { "message": "Password reset link sent to your email" }
```

## Password Requirements

- Minimum 8 characters
- At least one uppercase letter (A-Z)
- At least one number (0-9)

## Features

### Backend
- ✅ User registration with validation
- ✅ Password hashing with bcrypt
- ✅ JWT authentication
- ✅ Forgot password functionality
- ✅ MongoDB integration

### Frontend
- ✅ Responsive authentication pages
- ✅ Protected routes
- ✅ Form validation
- ✅ Error handling
- ✅ Context API for state management
- ✅ Dashboard after login

## Running Both Services

### Terminal 1 - Backend
```bash
cd Demo
npm install
node server.js
```

### Terminal 2 - Frontend
```bash
cd Demo/client
npm install
npm start
```

## Testing the Application

1. Open `http://localhost:3000` in your browser
2. Click "Sign up" to create a new account
3. Fill in your details (remember password requirements)
4. Click "Sign Up"
5. You'll be redirected to the dashboard
6. Logout and login with your credentials
7. You'll see your user information on the dashboard

## Database Models

### User Model
```javascript
{
  name: String (required),
  email: String (required, unique),
  password: String (required, hashed),
  createdAt: Date,
  updatedAt: Date
}
```

## Technologies

### Backend
- Express.js
- MongoDB
- Mongoose
- bcrypt (password hashing)
- JWT (authentication)
- Joi (validation)
- CORS

### Frontend
- React 18
- React Router v6
- Context API
- Fetch API
- CSS3

## Troubleshooting

### Connection Errors
- Ensure MongoDB is running
- Check if ports 5000 (backend) and 3000 (frontend) are available
- Verify `.env` files are properly configured

### CORS Issues
- Backend CORS is configured for `http://localhost:3000`
- Modify `server.js` if you need different origins

### Authentication Issues
- Clear browser localStorage and try again
- Check JWT_SECRET is set in `.env`
- Verify password meets requirements

## Next Steps

- Add email verification
- Implement refresh tokens
- Add user profile update
- Add role-based access control
- Add 2FA authentication

## License

ISC
#   h a c k e r - n e w s - s c r a p e r - m e r n  
 #   h a c k e r - n e w s - s c r a p e r - m e r n  
 
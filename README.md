# Clash Royale API App

This is a full-stack web application that provides information about Clash Royale cards, players, and clans using the official Clash Royale API. The frontend is built with React and Vite, while the backend is a Node.js Express server that communicates with the Clash Royale API and optionally stores data in MongoDB.

## Prerequisites

Before running the application, ensure you have the following installed:

- **Node.js** (version 16 or higher) and **npm** (comes with Node.js)
- **MongoDB** (optional, for storing card data locally)
- A **Clash Royale API Key** (required for API access)

### Obtaining a Clash Royale API Key

Since the application is not hosted and the Clash Royale API requires IP address whitelisting for security, you need to create your own API key:

1. Visit the [Clash Royale Developer Portal](https://developer.clashroyale.com/).
2. Sign in with your Supercell ID (create one if you don't have it).
3. Create a new API key.
4. **Important:** Add your current IP address to the whitelist. You can find your IP address by searching "what is my ip" in a web browser.
5. Copy the generated API key.

**Note:** The API key is tied to your IP address. If your IP changes, you'll need to update the whitelist in the developer portal.

## Installation

1. Clone or download this repository.
2. Navigate to the project root directory.
3. Install dependencies for the frontend:
   ```
   cd my-react-app
   npm install
   ```
4. Install dependencies for the backend:
   ```
   cd ../server
   npm install
   ```

## Setup

1. In the `server` directory, create a `.env` file.
2. Add your Clash Royale API key to the `.env` file:
   ```
   CR_API_KEY=your_api_key_here
   ```
   Replace `your_api_key_here` with the actual API key you obtained.

## Running the Application

### Option 1: Run Both Frontend and Backend Together

From the `my-react-app` directory:
```
npm run dev
```
This will start the Vite development server for the frontend (usually on http://localhost:5173) and the Node.js server for the backend (on http://localhost:3002).

### Option 2: Run Frontend and Backend Separately

**Frontend:**
From the `my-react-app` directory:
```
npm run dev
```

**Backend:**
From the `my-react-app` directory:
```
npm run server
```
Or from the `server` directory:
```
npm start
```

## MongoDB Setup (Optional)

If you want to use the MongoDB functionality for storing card data locally:

1. Install MongoDB on your system. You can download it from the [official MongoDB website](https://www.mongodb.com/try/download/community).
2. Start the MongoDB service. On Windows, you can use the MongoDB Compass or run `mongod` from the command line.
3. The application will automatically connect to MongoDB at `mongodb://localhost:27017/ClashRoyalAPIDB`.
4. The `/api/library` endpoint will use the local MongoDB database instead of fetching from the API each time.

If you don't set up MongoDB, the application will still work by fetching data directly from the Clash Royale API.

## Usage

Once running, open your web browser and navigate to the frontend URL (usually http://localhost:5173). You can:

- Browse the card catalog
- Search for players and view their stats
- Look up clan information
- View your personal card library (if MongoDB is set up)

## Project Structure

- `my-react-app/`: React frontend application
  - `src/components/`: React components for different features
  - `src/pages/`: Main page components
- `server/`: Node.js Express backend
  - `index.js`: Main server file with API routes

## Technologies Used

- **Frontend:** React, Vite, React Router
- **Backend:** Node.js, Express, Axios
- **Database:** MongoDB (optional)
- **API:** Clash Royale API

## Notes

- The application uses environment variables for API keys, so make sure your `.env` file is not committed to version control.
- If you encounter API rate limits, the Clash Royale API has request limits per key.
- For production deployment, additional security measures would be needed.

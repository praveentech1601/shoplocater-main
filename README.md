# Geolocation-Based Store Locator

A full-stack MERN application that allows users to find nearby stores on an interactive map using geolocation or address search.

## Technologies Used

- **React.js** - Frontend framework
- **Node.js** - Backend runtime
- **Express.js** - Backend web framework
- **MongoDB** - Database with geospatial queries
- **Leaflet** - Interactive map library
- **Mongoose** - MongoDB ODM

## Features

- 📍 Browser geolocation support
- 🔍 Address search functionality
- 🗺️ Interactive map with Leaflet
- 📊 MongoDB geospatial queries with 2dsphere index
- 🎯 Radius-based store search
- 📱 Responsive design

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (v4.4 or higher) installed and running locally, or MongoDB Atlas account
- npm or yarn

## Installation

1. **Clone or navigate to the project directory**

2. **Install all dependencies:**
   ```bash
   npm run install-all
   ```
   
   Or install manually:
   ```bash
   npm install
   cd backend && npm install
   cd ../frontend && npm install
   ```

3. **Set up MongoDB:**
   
   - **Option 1: Local MongoDB**
     - Make sure MongoDB is running on `mongodb://localhost:27017`
     - The default connection string is already configured
   
   - **Option 2: MongoDB Atlas (Cloud)**
     - Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
     - Create a cluster and get your connection string
     - Update the `MONGODB_URI` in `backend/.env`

4. **Configure environment variables:**
   
   Create a `backend/.env` file:
   ```env
   MONGODB_URI=mongodb://localhost:27017/storeLocator
   PORT=5000
   ```
   
   For MongoDB Atlas, use:
   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/storeLocator
   PORT=5000
   ```

5. **Seed the database with sample stores:**
   ```bash
   cd backend
   npm run seed
   ```
   
   This will create 8 sample stores in the New York area and set up the geospatial index.

## Running the Application

### Option 1: Run both servers concurrently (Recommended)
```bash
npm run dev
```

### Option 2: Run servers separately

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## MongoDB Geospatial Index Configuration

The application uses MongoDB's `2dsphere` index for efficient geospatial queries. The index is automatically created when you run the seed script.

### Manual Index Creation

If you need to create the index manually, connect to MongoDB and run:

```javascript
db.stores.createIndex({ location: "2dsphere" })
```

### Verify Index

To verify the index exists:
```javascript
db.stores.getIndexes()
```

You should see an index on the `location` field with type `2dsphere`.

## API Endpoints

### GET `/api/stores`
Get stores within a specified radius from a location.

**Query Parameters:**
- `latitude` (required) - Latitude of the search center
- `longitude` (required) - Longitude of the search center
- `radius` (optional) - Search radius in meters (default: 5000)

**Example:**
```
GET /api/stores?latitude=40.7128&longitude=-74.0060&radius=5000
```

### GET `/api/stores/all`
Get all stores in the database.

### GET `/api/health`
Health check endpoint.

## Project Structure

```
assignment/
├── backend/
│   ├── server.js          # Express server and API routes
│   ├── seed.js            # Database seeding script
│   ├── package.json
│   └── .env               # Environment variables (create this)
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── App.js         # Main app component
│   │   ├── App.css
│   │   ├── index.js
│   │   ├── index.css
│   │   └── components/
│   │       ├── MapComponent.js    # Leaflet map
│   │       ├── MapComponent.css
│   │       ├── SearchBar.js       # Address search
│   │       ├── SearchBar.css
│   │       ├── StoreList.js       # Store list display
│   │       └── StoreList.css
│   └── package.json
├── package.json           # Root package.json
└── README.md
```

## Usage

1. **Using Browser Geolocation:**
   - Click "Use My Location" button
   - Allow location access when prompted
   - Stores within the selected radius will be displayed

2. **Using Address Search:**
   - Enter an address in the search bar
   - Click "Search"
   - The map will center on the address and show nearby stores

3. **Adjusting Search Radius:**
   - Use the radius slider/input in the sidebar
   - The map will automatically update with stores in the new radius

## Sample Data

The seed script creates 8 sample stores in the New York area:
- Downtown Store
- Central Park Store
- Brooklyn Store
- Queens Store
- Manhattan Store
- Upper East Side Store
- Harlem Store
- Staten Island Store

## Notes

- **No API Keys Required:** This application uses OpenStreetMap tiles and Nominatim geocoding, which are free and don't require API keys.
- **Geolocation:** The browser will prompt for location permission. This is required for the "Use My Location" feature.
- **CORS:** The backend is configured to allow requests from the React frontend.

## Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running: `mongod` or check MongoDB service
- Verify connection string in `backend/.env`
- Check MongoDB logs for errors

### Stores Not Appearing
- Run the seed script: `cd backend && npm run seed`
- Verify the geospatial index exists
- Check browser console for API errors

### Map Not Loading
- Check browser console for errors
- Ensure Leaflet CSS is loaded (check Network tab)
- Verify internet connection (for map tiles)

## License

This project is for educational purposes.

# Backend Structure

## Project Organization

The backend is now organized in a clean MVC (Model-View-Controller) structure:

```
backend/
├── config/
│   └── database.js          # MongoDB connection configuration
├── controllers/
│   └── storeController.js   # Store-related business logic
├── models/
│   └── Store.js             # Store database schema/model
├── routes/
│   ├── index.js             # Main routes file
│   └── storeRoutes.js       # Store-specific routes
├── utils/
│   └── storeUtils.js         # Helper functions (dynamic store generation)
├── server.js                # Main application entry point
├── seed.js                  # Database seeding script
├── test-connection.js       # Connection testing utility
└── diagnose.js              # System diagnostic tool
```

## File Descriptions

### `config/database.js`
- Handles MongoDB connection
- Verifies geospatial index
- Provides connection error handling

### `models/Store.js`
- Defines Store schema
- Creates 2dsphere geospatial index
- Exports Store model

### `controllers/storeController.js`
- `getStoresWithinRadius()` - Get stores within radius with dynamic generation
- `getAllStores()` - Get all stores from database
- `healthCheck()` - Health check endpoint

### `routes/storeRoutes.js`
- Defines store-specific routes
- Maps routes to controller functions

### `routes/index.js`
- Main routes file
- Combines all route modules
- Defines health check route

### `utils/storeUtils.js`
- `generateDynamicStores()` - Generate stores dynamically
- `calculateDistance()` - Haversine distance calculation
- `getLocationName()` - Location name detection
- `getRandomHours()` - Generate random store hours
- `generatePhoneNumber()` - Generate location-aware phone numbers

### `server.js`
- Application entry point
- Sets up middleware
- Connects to database
- Registers routes
- Handles errors and graceful shutdown

## Route Structure

```
/api/stores          → GET stores within radius
/api/stores/all      → GET all stores
/api/health          → GET health check
```

## Benefits of This Structure

✅ **Separation of Concerns** - Each file has a single responsibility  
✅ **Maintainability** - Easy to find and modify code  
✅ **Scalability** - Easy to add new features  
✅ **Testability** - Each module can be tested independently  
✅ **Reusability** - Utils and models can be reused  
✅ **Clean Code** - Follows MVC pattern best practices  

## Adding New Features

To add a new feature:

1. **Model**: Create in `models/` if new data structure needed
2. **Controller**: Add business logic in `controllers/`
3. **Routes**: Define routes in `routes/`
4. **Utils**: Add helper functions in `utils/` if needed

Example: Adding a "Product" feature
- `models/Product.js` - Product schema
- `controllers/productController.js` - Product logic
- `routes/productRoutes.js` - Product routes
- Update `routes/index.js` to include product routes

# KhatraKicks Setup Instructions

## 🚀 Quick Fix for Login and Product Issues

### Prerequisites
- Node.js (v14 or higher)
- MySQL database
- Git

### Step 1: Database Setup

1. **Create MySQL Database**
   ```sql
   CREATE DATABASE sneaker_store;
   ```

2. **Update Database Configuration**
   - Edit `backend/config.env`
   - Update the database credentials:
   ```
   DB_HOST=localhost
   DB_USER=your_mysql_username
   DB_PASSWORD=your_mysql_password
   DB_NAME=sneaker_store
   DB_PORT=3306
   ```

### Step 2: Backend Setup

1. **Install Dependencies**
   ```bash
   cd backend
   npm install
   ```

2. **Setup Database and Seed Data**
   ```bash
   node setup.js
   ```
   This will:
   - Create all database tables
   - Seed test users and products
   - Show you the test account credentials

3. **Start Backend Server**
   ```bash
   npm start
   ```
   Server will run on http://localhost:5000

### Step 3: Frontend Setup

1. **Install Dependencies**
   ```bash
   cd frontend
   npm install
   ```

2. **Start Frontend Development Server**
   ```bash
   npm run dev
   ```
   Frontend will run on http://localhost:5173

### Step 4: Test Accounts

After running the setup, you can use these test accounts:

#### Normal Users:
- **Email:** john@gmail.com
- **Password:** john123

- **Email:** Bahubali@gmail.com  
- **Password:** bahubali123

#### Admin User:
- **Email:** admin@gmail.com
- **Password:** admin123

### Step 5: Troubleshooting

#### If Login Still Doesn't Work:

1. **Check Backend Server**
   - Ensure backend is running on port 5000
   - Check console for any errors

2. **Check Database Connection**
   - Verify MySQL is running
   - Check database credentials in `config.env`

3. **Check Browser Console**
   - Open Developer Tools (F12)
   - Look for any API errors in the Console tab

4. **Clear Browser Data**
   - Clear localStorage and cookies
   - Try logging in again

#### If Products Don't Load:

1. **Check Product Seeding**
   - Run `node setup.js` again
   - Check if products were created in database

2. **Check API Endpoints**
   - Visit http://localhost:5000/api/products
   - Should return product data

3. **Check Frontend API Calls**
   - Open browser console
   - Look for API request logs

### Common Issues and Solutions

#### Issue: "Cannot connect to database"
**Solution:** 
- Check MySQL is running
- Verify database credentials
- Ensure database `sneaker_store` exists

#### Issue: "Login failed"
**Solution:**
- Check if backend server is running
- Verify test accounts were created
- Check browser console for API errors

#### Issue: "Products not loading"
**Solution:**
- Run setup script again
- Check if products were seeded
- Verify API endpoints are working

#### Issue: "CORS errors"
**Solution:**
- Backend is configured for CORS
- Frontend proxy is set up correctly
- No additional configuration needed

### Development Commands

```bash
# Backend
cd backend
npm start          # Start server
node setup.js      # Setup database
npm test          # Run tests

# Frontend  
cd frontend
npm run dev       # Start development server
npm run build     # Build for production
```

### File Structure

```
Coursework/
├── backend/
│   ├── config/
│   │   └── database.js
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── seeders/
│   ├── config.env
│   ├── setup.js
│   └── index.js
└── frontend/
    ├── src/
    │   ├── components/
    │   ├── contexts/
    │   ├── pages/
    │   ├── services/
    │   └── utils/
    └── vite.config.js
```

### API Endpoints

- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `GET /api/products` - Get all products
- `GET /api/products/featured` - Get featured products
- `GET /api/products/:id` - Get single product

### Support

If you're still experiencing issues:

1. Check the browser console for errors
2. Check the backend server console for errors
3. Verify all environment variables are set correctly
4. Ensure MySQL database is running and accessible

The setup script will create all necessary data and show you exactly what accounts are available for testing. 
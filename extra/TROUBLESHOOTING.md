# Troubleshooting Guide

## 🔧 Common Issues and Solutions

### 1. Login Issues

#### Problem: "Login failed" or "Invalid credentials"
**Solutions:**
1. **Check if backend is running**
   ```bash
   # In backend directory
   npm start
   ```
   Should show: "Server running on port 5000"

2. **Check database connection**
   - Ensure MySQL is running
   - Verify database credentials in `backend/config.env`
   - Test connection: `mysql -u your_username -p`

3. **Re-run database setup**
   ```bash
   cd backend
   node setup.js
   ```

4. **Check browser console**
   - Open Developer Tools (F12)
   - Look for API errors in Console tab
   - Check Network tab for failed requests

#### Problem: "Network error" or "Cannot connect to server"
**Solutions:**
1. **Check if backend server is running**
   - Visit http://localhost:5000/api/health
   - Should return: `{"status":"OK","message":"Sneaker Store API is running"}`

2. **Check CORS configuration**
   - Backend is configured for `http://localhost:5173`
   - Frontend proxy is set up correctly

3. **Check firewall/antivirus**
   - Temporarily disable firewall
   - Check if port 5000 is blocked

### 2. Product Issues

#### Problem: "Products not loading" or "No products found"
**Solutions:**
1. **Check if products were seeded**
   ```bash
   cd backend
   node setup.js
   ```

2. **Check API endpoint**
   - Visit http://localhost:5000/api/products
   - Should return product data

3. **Check database**
   ```sql
   USE sneaker_store;
   SELECT * FROM Products WHERE is_active = 1;
   ```

#### Problem: "Featured products not showing"
**Solutions:**
1. **Check featured products endpoint**
   - Visit http://localhost:5000/api/products/featured
   - Should return featured products

2. **Check if products are marked as featured**
   ```sql
   SELECT * FROM Products WHERE is_featured = 1 AND is_active = 1;
   ```

### 3. Database Issues

#### Problem: "Cannot connect to database"
**Solutions:**
1. **Check MySQL service**
   ```bash
   # Windows
   net start mysql
   
   # Linux/Mac
   sudo service mysql start
   ```

2. **Check database credentials**
   - Edit `backend/config.env`
   - Verify username, password, database name

3. **Create database if it doesn't exist**
   ```sql
   CREATE DATABASE sneaker_store;
   ```

#### Problem: "Table doesn't exist"
**Solutions:**
1. **Re-run database setup**
   ```bash
   cd backend
   node setup.js
   ```

2. **Check if tables were created**
   ```sql
   USE sneaker_store;
   SHOW TABLES;
   ```

### 4. Frontend Issues

#### Problem: "Page not loading" or "White screen"
**Solutions:**
1. **Check if frontend is running**
   ```bash
   cd frontend
   npm run dev
   ```
   Should show: "Local: http://localhost:5173/"

2. **Check browser console**
   - Open Developer Tools (F12)
   - Look for JavaScript errors

3. **Clear browser cache**
   - Hard refresh: Ctrl+F5
   - Clear localStorage and cookies

#### Problem: "API calls failing"
**Solutions:**
1. **Check proxy configuration**
   - Verify `vite.config.js` has correct proxy setup
   - Should proxy `/api` to `http://localhost:5000`

2. **Check backend server**
   - Ensure backend is running on port 5000
   - Check if API endpoints are accessible

### 5. Environment Issues

#### Problem: "Environment variables not found"
**Solutions:**
1. **Check config.env file**
   - Ensure `backend/config.env` exists
   - Verify all required variables are set

2. **Check .env file**
   - Some systems might need `.env` instead of `config.env`
   - Copy `config.env` to `.env` if needed

#### Problem: "JWT_SECRET not found"
**Solutions:**
1. **Check JWT_SECRET in config.env**
   ```
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   ```

2. **Restart backend server**
   ```bash
   cd backend
   npm start
   ```

### 6. Development Tools

#### Useful Commands:
```bash
# Check if ports are in use
netstat -an | findstr :5000
netstat -an | findstr :5173

# Check MySQL status
mysql -u root -p -e "SHOW DATABASES;"

# Check Node.js version
node --version
npm --version

# Clear npm cache
npm cache clean --force
```

#### Debug Mode:
1. **Backend debugging**
   - Add `console.log()` statements in controllers
   - Check server console for errors

2. **Frontend debugging**
   - Open browser Developer Tools
   - Check Console and Network tabs
   - Use React Developer Tools extension

### 7. Test Accounts

After running setup, these accounts should work:

**Normal Users:**
- Email: `john@gmail.com` / Password: `john123`
- Email: `Bahubali@gmail.com` / Password: `bahubali123`

**Admin User:**
- Email: `admin@gmail.com` / Password: `admin123`

### 8. Quick Reset

If everything is broken, try this complete reset:

```bash
# 1. Stop all servers (Ctrl+C)

# 2. Reset database
cd backend
node setup.js

# 3. Start backend
npm start

# 4. In new terminal, start frontend
cd frontend
npm run dev

# 5. Test login with admin@gmail.com / admin123
```

### 9. Getting Help

If you're still having issues:

1. **Check the logs**
   - Backend console output
   - Browser console output
   - Database error logs

2. **Verify setup**
   - Run `node setup.js` again
   - Check if all dependencies are installed
   - Verify database connection

3. **Common mistakes**
   - Forgetting to start backend server
   - Wrong database credentials
   - Port conflicts
   - Missing environment variables

The setup script should handle most issues automatically. If problems persist, check the specific error messages and refer to this troubleshooting guide. 
# Sneaker Store E-Commerce Project

## Project Description
A full-stack e-commerce web application for sneaker sales, featuring:
- Modern React frontend (Vite, Tailwind CSS)
- Secure Node.js/Express backend (Sequelize ORM, MySQL)
- User authentication (JWT, password hashing)
- Product management, cart, orders, reviews, favorites, coupons
- Admin panel, profile management, and more

---

## Repository Structure
```
/frontend   # React code (UI, components, pages, assets)
/backend    # Node.js/Express code (API, models, controllers, seeders)
/README.md  # Project overview and instructions
```

---

## How to Run the Project

### 1. Clone the Repository
```sh
git clone <your-repo-url>
cd <repo-folder>
```

### 2. Backend Setup
```sh
cd backend
npm install
# Create a .env file in /backend with your MySQL credentials (see below)
node seed.js   # Seed the database with sample data
npm run dev    # or: node index.js
```

### 3. Frontend Setup
```sh
cd frontend
npm install
npm run dev
# Open http://localhost:5173 in your browser
```

---

## Database Schema Setup
- Requires MySQL running locally or remotely
- Create a database named `sneaker_store`
- Example .env file for backend:
  ```
  DB_HOST=localhost
  DB_USER=your_mysql_user
  DB_PASSWORD=your_mysql_password
  DB_NAME=sneaker_store
  DB_PORT=3306
  JWT_SECRET=your_jwt_secret
  PORT=5000
  NODE_ENV=development
  ```
- Run `node seed.js` in `/backend` to create tables and seed data

---

## Video Demo
[YouTube Video Link Here]

---

## GitHub Repository
[GitHub Repo Link Here]

---


## Commit Message Guidelines
- Use clear, descriptive commit messages (e.g., `Add product model and seeder`, `Implement JWT authentication`, `Fix product image upload bug`)
- Avoid generic messages like `final commit` or `update`
- Each commit should represent a logical, meaningful change

---

For any questions or issues, please open an issue or contact the project maintainer. 
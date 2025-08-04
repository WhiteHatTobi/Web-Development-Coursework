const { sequelize } = require('./config/database');
const { seedProducts } = require('./seeders/products');
const { seedUsers } = require('./seeders/users');
const seedContactInfo = require('./seeders/contactInfo');

const setupDatabase = async () => {
  try {
    console.log('🚀 Starting database setup...');
    
    // Test database connection
    await sequelize.authenticate();
    console.log('✅ Database connected successfully');
    
    // Sync database (create tables)
    await sequelize.sync({ force: true });
    console.log('✅ Database tables created');
    
    // Seed users first
    await seedUsers();
    
    // Seed products
    await seedProducts();

    // Seed contact info
    await seedContactInfo();
    
    console.log('🎉 Database setup completed successfully!');
    console.log('\n📋 Test Accounts:');
    console.log('👤 Normal User: john@gmail.com / john123');
    console.log('👤 Normal User: Bahubali@gmail.com / bahubali123');
    console.log('👨‍💼 Admin User: admin@gmail.com / admin123');
    console.log('\n🌐 Start the backend server with: npm start');
    console.log('🌐 Start the frontend with: cd ../frontend && npm run dev');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error setting up database:', error);
    process.exit(1);
  }
};

setupDatabase(); 
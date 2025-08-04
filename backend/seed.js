const { sequelize } = require('./config/database');
const { seedProducts } = require('./seeders/products');
const { seedUsers } = require('./seeders/users');
const seedContactInfo = require('./seeders/contactInfo');

const runSeeds = async () => {
  try {
    console.log('🌱 Starting database seeding...');
    
    // Test database connection
    await sequelize.authenticate();
    console.log('✅ Database connected successfully');
    
    // Sync database
    await sequelize.sync({ force: true });
    console.log('✅ Database synced');
    
    // Seed users first
    await seedUsers();
    
    // Seed products
    await seedProducts();

    // Seed contact info
    await seedContactInfo();
    
    console.log('🎉 All seeds completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error running seeds:', error);
    process.exit(1);
  }
};

runSeeds(); 
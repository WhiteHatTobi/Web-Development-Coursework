const { User } = require('../models');

const seedUsers = async () => {
  try {
    console.log('👥 Seeding users...');

    const users = [
      {
        firstName: 'John',
        lastName: 'Rai',
        email: 'john@gmail.com',
        password: 'john123',
        phone: '9811122233',
        address: 'Pokhara, Nepal',
        role: 'user'
      },
      {
        firstName: 'Bahu',
        lastName: 'Bali',
        email: 'Bahubali@gmail.com',
        password: 'bahubali123',
        phone: '9844455566',
        address: 'Kathmandu, Nepal',
        role: 'user'
      },
      {
        firstName: 'Admin',
        lastName: 'User',
        email: 'admin@gmail.com',
        password: 'admin123',
        phone: '9899988877',
        address: 'Pharping, Nepal',
        role: 'admin'
      }
    ];

    for (const userData of users) {
      await User.create(userData);
    }

    console.log(`✅ Created ${users.length} users`);
  } catch (error) {
    console.error('❌ Error seeding users:', error);
    throw error;
  }
};

module.exports = { seedUsers }; 
const { ContactInfo } = require('../models');

module.exports = async () => {
  const count = await ContactInfo.count();
  if (count === 0) {
    await ContactInfo.create({
      email: 'support@sneakerstore.com',
      phone: '9841222547',
      address: 'Kathmandu, Nepal',
      businessHours: 'Monday - Friday: 9:00 AM - 6:00 PM; Saturday: closed; Sunday: 9:00 AM - 6:00 PM'
    });
  }
}; 
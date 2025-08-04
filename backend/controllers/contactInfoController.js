const { ContactInfo } = require('../models');

// Get contact info
const getContactInfo = async (req, res) => {
  try {
    let info = await ContactInfo.findOne();
    if (!info) {
      info = await ContactInfo.create({});
    }
    res.json(info);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch contact info' });
  }
};

// Update contact info (admin only)
const updateContactInfo = async (req, res) => {
  try {
    let info = await ContactInfo.findOne();
    if (!info) {
      info = await ContactInfo.create({});
    }
    const { email, phone, address, businessHours } = req.body;
    await info.update({ email, phone, address, businessHours });
    res.json(info);
  } catch (error) {
    res.status(500).json({ message: 'Failed to update contact info' });
  }
};

module.exports = { getContactInfo, updateContactInfo }; 
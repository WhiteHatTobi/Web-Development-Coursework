const express = require('express');
const { getContactInfo, updateContactInfo } = require('../controllers/contactInfoController');
const { adminAuth, auth } = require('../middleware/auth');

const router = express.Router();

// Public: get contact info
router.get('/', getContactInfo);
// Admin: update contact info
router.put('/', adminAuth, updateContactInfo);

module.exports = router; 
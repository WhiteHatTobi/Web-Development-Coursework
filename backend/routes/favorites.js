const express = require('express');
const { body } = require('express-validator');
const { auth } = require('../middleware/auth');
const {
  getFavorites,
  addToFavorites,
  removeFromFavorites
} = require('../controllers/favoriteController');

const router = express.Router();

// Validation middleware
const addToFavoritesValidation = [
  body('productId')
    .isInt({ min: 1 })
    .withMessage('Product ID must be a positive integer')
];

// All favorites routes require authentication
router.use(auth);

// Routes
router.get('/', getFavorites);
router.post('/', addToFavoritesValidation, addToFavorites);
router.delete('/:productId', removeFromFavorites);

module.exports = router; 
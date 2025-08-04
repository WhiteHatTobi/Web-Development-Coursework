const express = require('express');
const { body } = require('express-validator');
const { auth } = require('../middleware/auth');
const {
  getProductReviews,
  createReview,
  updateReview,
  deleteReview
} = require('../controllers/reviewController');

const router = express.Router();

// Validation middleware
const reviewValidation = [
  body('productId')
    .isInt({ min: 1 })
    .withMessage('Product ID must be a positive integer'),
  body('rating')
    .isInt({ min: 1, max: 5 })
    .withMessage('Rating must be between 1 and 5'),
  body('comment')
    .optional()
    .isLength({ max: 1000 })
    .withMessage('Comment must be less than 1000 characters')
];

// Public routes
router.get('/product/:productId', getProductReviews);

// Protected routes
router.post('/', auth, reviewValidation, createReview);
router.put('/:id', auth, reviewValidation, updateReview);
router.delete('/:id', auth, deleteReview);

module.exports = router; 
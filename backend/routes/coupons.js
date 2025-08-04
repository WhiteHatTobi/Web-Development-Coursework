const express = require('express');
const { body } = require('express-validator');
const { auth, adminAuth } = require('../middleware/auth');
const {
  validateCoupon,
  getAllCoupons,
  createCoupon,
  updateCoupon,
  deleteCoupon
} = require('../controllers/couponController');

const router = express.Router();

// Validation middleware
const couponValidation = [
  body('code')
    .trim()
    .isLength({ min: 3, max: 20 })
    .withMessage('Coupon code must be between 3 and 20 characters'),
  body('description')
    .trim()
    .notEmpty()
    .withMessage('Description is required'),
  body('discountType')
    .isIn(['percentage', 'fixed'])
    .withMessage('Discount type must be percentage or fixed'),
  body('discountValue')
    .isFloat({ min: 0 })
    .withMessage('Discount value must be a positive number'),
  body('minPurchase')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('Minimum purchase must be a positive number'),
  body('maxDiscount')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('Maximum discount must be a positive number'),
  body('usageLimit')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Usage limit must be a positive integer'),
  body('validUntil')
    .isISO8601()
    .withMessage('Valid until must be a valid date')
];

const validateCouponValidation = [
  body('code')
    .trim()
    .notEmpty()
    .withMessage('Coupon code is required'),
  body('subtotal')
    .isFloat({ min: 0 })
    .withMessage('Subtotal must be a positive number')
];

// Public routes
router.post('/validate', validateCouponValidation, validateCoupon);

// Admin routes (protected)
router.get('/', adminAuth, getAllCoupons);
router.post('/', adminAuth, couponValidation, createCoupon);
router.put('/:id', adminAuth, couponValidation, updateCoupon);
router.delete('/:id', adminAuth, deleteCoupon);

module.exports = router; 
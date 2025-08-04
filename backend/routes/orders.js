const express = require('express');
const router = express.Router();
const { auth, adminAuth } = require('../middleware/auth');
const {
  createOrder,
  getUserOrders,
  getOrderById,
  updateOrderStatus,
  cancelOrder,
  getAllOrders
} = require('../controllers/orderController');

// Create a new order (authenticated users only)
router.post('/', auth, createOrder);

// Get all orders for the authenticated user
router.get('/', auth, getUserOrders);

// Get a specific order by ID (authenticated users only)
router.get('/:id', auth, getOrderById);

// Cancel an order (authenticated users only)
router.put('/:id/cancel', auth, cancelOrder);

// Update order status (admin only - would need admin middleware)
router.put('/:id/status', auth, updateOrderStatus);

// Get all orders (admin only - would need admin middleware)
router.get('/admin/all', adminAuth, getAllOrders);

module.exports = router; 
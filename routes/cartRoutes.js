const express = require('express');
const cartController = require('../controllers/cartController');
const { requireUser } = require('../middleware/auth');

const router = express.Router();

router.use(requireUser);
router.get('/', cartController.getCart);
router.post('/items', cartController.addToCart);
router.put('/items/:itemId', cartController.updateCartItem);
router.delete('/items/:itemId', cartController.removeCartItem);

module.exports = router;

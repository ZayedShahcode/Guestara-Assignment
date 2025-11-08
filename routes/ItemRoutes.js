const express = require('express');
const router = express.Router();
const itemController = require('../controllers/ItemController');

// Create a new item
router.post('/', itemController.createItem);

// Get all items
router.get('/', itemController.getAllItems);

// Get items by category ID
router.get('/category/:categoryId', itemController.getItemsByCategoryId);

// Get items by subcategory ID
router.get('/subcategory/:subCategoryId', itemController.getItemsBySubCategoryId);

// Get item by ID
router.get('/id/:id', itemController.getItemById);

// Search items by name
router.get('/search', itemController.searchItemsByName);

// Update item
router.put('/:id', itemController.updateItem);

module.exports = router;

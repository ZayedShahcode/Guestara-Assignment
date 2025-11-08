const express = require('express');
const router = express.Router();
const subCategoryController = require('../controllers/SubCategoryController');

// Create a new subcategory
router.post('/', subCategoryController.createSubCategory);

// Get all subcategories
router.get('/', subCategoryController.getAllSubCategories);

// Get subcategories by category ID
router.get('/category/:categoryId', subCategoryController.getSubCategoriesByCategoryId);

// Get subcategory by ID
router.get('/id/:id', subCategoryController.getSubCategoryById);

// Get subcategory by name
router.get('/name/:name', subCategoryController.getSubCategoryByName);

// Update subcategory
router.put('/:id', subCategoryController.updateSubCategory);

module.exports = router;

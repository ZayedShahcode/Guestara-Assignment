const SubCategory = require('../models/SubCategory');
const Category = require('../models/Category');

// Create a new subcategory
exports.createSubCategory = async (req, res) => {
    try {
        // Check if category exists
        const category = await Category.findById(req.body.categoryId);
        if (!category) {
            return res.status(404).json({ message: 'Category not found' });
        }

        // If tax applicability is not provided, inherit from category
        if (req.body.taxApplicability === undefined) {
            req.body.taxApplicability = category.taxApplicability;
        }
        
        // If tax is not provided and tax is applicable, inherit from category
        if (req.body.taxApplicability && req.body.tax === undefined) {
            req.body.tax = category.tax;
        }

        const subCategory = new SubCategory(req.body);
        await subCategory.save();
        res.status(201).json(subCategory);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Get all subcategories
exports.getAllSubCategories = async (req, res) => {
    try {
        const subCategories = await SubCategory.find().populate('categoryId');
        res.json(subCategories);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get subcategories by category ID
exports.getSubCategoriesByCategoryId = async (req, res) => {
    try {
        const subCategories = await SubCategory.find({ categoryId: req.params.categoryId })
            .populate('categoryId');
        res.json(subCategories);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get subcategory by ID
exports.getSubCategoryById = async (req, res) => {
    try {
        const subCategory = await SubCategory.findById(req.params.id)
            .populate('categoryId');
        if (!subCategory) {
            return res.status(404).json({ message: 'SubCategory not found' });
        }
        res.json(subCategory);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get subcategory by name
exports.getSubCategoryByName = async (req, res) => {
    try {
        const subCategory = await SubCategory.findOne({ 
            name: req.params.name,
            categoryId: req.query.categoryId 
        }).populate('categoryId');
        if (!subCategory) {
            return res.status(404).json({ message: 'SubCategory not found' });
        }
        res.json(subCategory);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update subcategory
exports.updateSubCategory = async (req, res) => {
    try {
        const subCategory = await SubCategory.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        ).populate('categoryId');
        if (!subCategory) {
            return res.status(404).json({ message: 'SubCategory not found' });
        }
        res.json(subCategory);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

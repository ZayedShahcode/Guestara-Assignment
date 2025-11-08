const Item = require('../models/Item');
const Category = require('../models/Category');
const SubCategory = require('../models/SubCategory');

// Create a new item
exports.createItem = async (req, res) => {
    try {
        // Check if category exists
        const category = await Category.findById(req.body.categoryId);
        if (!category) {
            return res.status(404).json({ message: 'Category not found' });
        }

        // If subcategory is provided, check if it exists and belongs to the category
        if (req.body.subCategoryId) {
            const subCategory = await SubCategory.findOne({
                _id: req.body.subCategoryId,
                categoryId: req.body.categoryId
            });
            if (!subCategory) {
                return res.status(404).json({ message: 'SubCategory not found or does not belong to the specified category' });
            }
        }

        // Calculate total amount
        req.body.totalAmount = req.body.baseAmount - (req.body.discount || 0);

        const item = new Item(req.body);
        await item.save();
        res.status(201).json(item);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Get all items
exports.getAllItems = async (req, res) => {
    try {
        const items = await Item.find()
            .populate('categoryId')
            .populate('subCategoryId');
        res.json(items);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get items by category ID
exports.getItemsByCategoryId = async (req, res) => {
    try {
        const items = await Item.find({ categoryId: req.params.categoryId })
            .populate('categoryId')
            .populate('subCategoryId');
        res.json(items);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get items by subcategory ID
exports.getItemsBySubCategoryId = async (req, res) => {
    try {
        const items = await Item.find({ subCategoryId: req.params.subCategoryId })
            .populate('categoryId')
            .populate('subCategoryId');
        res.json(items);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get item by ID
exports.getItemById = async (req, res) => {
    try {
        const item = await Item.findById(req.params.id)
            .populate('categoryId')
            .populate('subCategoryId');
        if (!item) {
            return res.status(404).json({ message: 'Item not found' });
        }
        res.json(item);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Search items by name
exports.searchItemsByName = async (req, res) => {
    try {
        const searchQuery = req.query.name;
        const items = await Item.find({
            name: { $regex: searchQuery, $options: 'i' }
        })
            .populate('categoryId')
            .populate('subCategoryId');
        res.json(items);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update item
exports.updateItem = async (req, res) => {
    try {
        // If baseAmount or discount is being updated, recalculate totalAmount
        if (req.body.baseAmount !== undefined || req.body.discount !== undefined) {
            const item = await Item.findById(req.params.id);
            const baseAmount = req.body.baseAmount !== undefined ? req.body.baseAmount : item.baseAmount;
            const discount = req.body.discount !== undefined ? req.body.discount : item.discount;
            req.body.totalAmount = baseAmount - discount;
        }

        const updatedItem = await Item.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        )
            .populate('categoryId')
            .populate('subCategoryId');
        if (!updatedItem) {
            return res.status(404).json({ message: 'Item not found' });
        }
        res.json(updatedItem);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

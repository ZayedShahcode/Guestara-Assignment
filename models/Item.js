const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    image: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    categoryId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Category',
        required: true
    },
    subCategoryId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'SubCategory',
        // Not required as items can be directly under category
    },
    taxApplicability: {
        type: Boolean,
        required: true
    },
    tax: {
        type: Number,
        required: function() {
            return this.taxApplicability;
        }
    },
    baseAmount: {
        type: Number,
        required: true
    },
    discount: {
        type: Number,
        default: 0
    },
    totalAmount: {
        type: Number,
        required: true
    }
}, {
    timestamps: true
});

// Compound index to ensure unique names within a category/subcategory combination
itemSchema.index({ categoryId: 1, subCategoryId: 1, name: 1 }, { unique: true });

const Item = mongoose.model('Item', itemSchema);
module.exports = Item;

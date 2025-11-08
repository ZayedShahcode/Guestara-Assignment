const mongoose = require('mongoose');

const subCategorySchema = new mongoose.Schema({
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
    taxApplicability: {
        type: Boolean,
        required: true
    },
    tax: {
        type: Number,
        required: function() {
            return this.taxApplicability;
        }
    }
}, {
    timestamps: true
});

// Compound index to ensure unique names within a category
subCategorySchema.index({ categoryId: 1, name: 1 }, { unique: true });

const SubCategory = mongoose.model('SubCategory', subCategorySchema);
module.exports = SubCategory;

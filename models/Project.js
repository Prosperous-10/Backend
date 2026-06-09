const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
    projectName: { 
        type: String, 
        required: true 
    },
    title: { 
        type: String, 
        required: true 
    },
    price: { 
        type: String, // String so you can write things like "1,00,00,000 TK"
        required: true 
    },
    location: { 
        type: String, 
        required: true 
    },
    description: { 
        type: String 
    },
    propertyType: {
        type: String, // e.g., "Appartment", "Villa", "Shop"
        required: true
    },
    status: {
        type: String, // e.g., "For Sell", "For Rent"
        required: true
    },
    size: {
        type: String // e.g., "1800 Sqft"
    },
    bedrooms: {
        type: String // e.g., "4 Bed"
    },
    bathrooms: {
        type: String // e.g., "4 Bath"
    },
    verandas: { type: String },
    images: [{ 
        type: String // This will hold the secure image links later
    }]
}, { timestamps: true }); // Automatically adds 'createdAt' dates

module.exports = mongoose.model('Project', projectSchema);
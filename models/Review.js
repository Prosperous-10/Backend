const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
    clientName: { 
        type: String, 
        required: true 
    },
    profession: { 
        type: String 
    },
    comment: { 
        type: String, 
        required: true 
    },
    image: { 
        type: String // Cloudinary URL for the client's photo
    }
});

module.exports = mongoose.model('Review', reviewSchema);
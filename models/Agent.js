const mongoose = require('mongoose');

const agentSchema = new mongoose.Schema({
    name: { 
        type: String, 
        required: true 
    },
    designation: { 
        type: String, 
        required: true 
    },
    image: { 
        type: String // Cloudinary URL for the agent's headshot
    },
    facebookLink: { type: String },
    twitterLink: { type: String },
    instagramLink: { type: String }
});

module.exports = mongoose.model('Agent', agentSchema);
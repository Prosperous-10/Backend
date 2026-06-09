const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

// Fix DNS for Windows connection issues
const dns = require('node:dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);

// Import our Blueprint and Upload Tool
const Project = require('./models/Project');
const upload = require('./config/cloudinary');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ Successfully connected to MongoDB!'))
  .catch((err) => console.error('❌ MongoDB connection error:', err));


// --- THE REAL ESTATE API ROUTES ---

// POST Route: Upload a new property
// 'upload.array('images', 5)' tells the server to expect up to 5 image files from the frontend
app.post('/api/projects', upload.array('images', 5), async (req, res) => {
    try {
        // 1. Grab all the text data from the frontend form
        const { projectName, title, price, location, propertyType, status, size, bedrooms, bathrooms, verandas, description } = req.body;
        // 2. Grab the secure Cloudinary URLs for the images we just uploaded
        const imageUrls = req.files.map(file => file.path);

        // 3. Build the new property using our Project Blueprint
        const newProject = new Project({
            projectName,
            title, 
            price, 
            location, 
            propertyType, 
            status, 
            size, 
            bedrooms, 
            bathrooms,
            verandas,
            description,
            images: imageUrls
        });

        // 4. Save it to MongoDB
        await newProject.save();
        
        // 5. Send a success message back to the frontend
        res.status(201).json({ message: 'Property listed successfully!', project: newProject });

    } catch (error) {
        console.error('Upload Error:', error);
        res.status(500).json({ message: 'Failed to upload property', error: error.message });
    }
});

// GET Route: Fetch all properties for the main page
app.get('/api/projects', async (req, res) => {
    try {
        const projects = await Project.find().sort({ createdAt: -1 }); // Shows newest first
        res.status(200).json(projects);
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch projects', error: error.message });
    }
});

// GET Route: Fetch a single property for the details page
app.get('/api/projects/:id', async (req, res) => {
    try {
        const project = await Project.findById(req.params.id);
        if (!project) return res.status(404).json({ message: 'Property not found' });
        res.status(200).json(project);
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch property', error: error.message });
    }
});

// POST Route: Admin Login Checker
app.post('/api/login', (req, res) => {
    // Grab the password the user typed in the frontend
    const { password } = req.body;
    
    // Check if it matches the secret password in your .env file
    if (password === process.env.ADMIN_PASSWORD) {
        res.status(200).json({ success: true, message: 'Login successful' });
    } else {
        res.status(401).json({ success: false, message: 'Invalid password' });
    }
});

// DELETE Route: Delete a property by its ID
app.delete('/api/projects/:id', async (req, res) => {
    try {
        // Ask MongoDB to find the property and destroy it
        const deletedProject = await Project.findByIdAndDelete(req.params.id);
        
        if (!deletedProject) {
            return res.status(404).json({ message: 'Property not found' });
        }
        res.status(200).json({ message: 'Property deleted successfully' });
    } catch (error) {
        console.error('Delete Error:', error);
        res.status(500).json({ message: 'Failed to delete property', error: error.message });
    }
});


// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server is running on http://localhost:${PORT}`);
});
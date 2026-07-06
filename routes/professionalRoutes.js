const express = require('express');
const router = express.Router();

const Professional = require('../models/Professional');

// Get all professionals
router.get('/', async (req, res) => {
    try {
        const professionals = await Professional.find();
        res.status(200).json(professionals);
    } catch (error) {
        res.status(500).json({ error: "Server error" });
    }
});

// Get a professional by ID
router.get('/:id', async (req, res) => {
    try {
        const target = await Professional.findById(req.params.id);
        if (!target) {
            return res.status(404).json({ error: 'Professional not Found' });
        }
        res.status(200).json(target);
    } catch (error) {
        res.status(500).json({ error: "Invalid id format" });
    }
});

// Create
router.post('/', async (req, res) => {
    try {
        const newProfile = new Professional(req.body);
        const savedProfile = await newProfile.save();
        res.status(201).json(savedProfile);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Delete
router.delete('/:id', async (req, res) => {
    try {
        const deleted = await Professional.findByIdAndDelete(req.params.id);
        if (!deleted) {
            return res.status(404).json({ error: "Professional not Found" });
        }
        res.status(200).json({ message: "Professional deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: "Invalid id format" });
    }
});

// Update
router.put('/:id', async (req, res) => {
    try {
        const updated = await Professional.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!updated) {
            return res.status(404).json({ error: "Professional not Found" });
        }
        res.status(200).json(updated);
    } catch (error) {
        res.status(500).json({ error: "Server Error" });
    }
});

module.exports = router;
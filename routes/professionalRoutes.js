const express = require('express');
const router= express.Router();

const professionals = require('../data/professionals')

router.get('/', (req, res) => {
res.status(200).json(professionals);
});

router.get('/:id', (req, res) => {
const targetId = parseInt(req.params.id);
const result = professionals.find(p => p.id ===
targetId);
if (!result) {
return res.status(404).json({ error: "Professional not found" });
}
res.status(200).json(result);
});

router.post('/', (req, res) => {
const { name, category } = req.body;
if (!name || !category) {
return res.status(400).json({ error: "Missing required fields" })
}
const generatedProfile = {
id: professionals.length + 1,
name: name,
category: category
};
professionals.push(generatedProfile);
res.status(201).json(generatedProfile);
})

router.delete('/:id', (req, res) => {
const searchId = parseInt(req.params.id);
const locationIndex = professionals.findIndex(p => p.
id === searchId);
if (locationIndex === -1) {
return res.status(404).json({ error: "Item not found" });
}
res.status(200).json({
message: "Data purged from registry successfully"
});
});
module.exports = router;
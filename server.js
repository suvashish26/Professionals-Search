const express = require('express');
const app = express();

const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/professionalsDB')
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.error('Could not connect to MongoDB', err));

app.use(express.json());

const professionalRoutes = require('./routes/professionalRoutes');

app.use('/api/professionals', professionalRoutes);

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server live on port ${PORT}`);
});
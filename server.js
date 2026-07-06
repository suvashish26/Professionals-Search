require('dotenv').config(); 
const express = require('express');
const app = express();

const mongoose = require('mongoose');

app.use(express.json());
//Database connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.error('Could not connect to MongoDB', err));



const professionalRoutes = require('./routes/professionalRoutes');

app.use('/api/professionals', professionalRoutes);

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server live on port ${PORT}`);
});
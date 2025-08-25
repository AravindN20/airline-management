require('dotenv').config(); // This should be the first line
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const airlineRoutes = require('./airline.route.js');

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Use the MONGO_URI from your .env file
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB connected successfully"))
    .catch(err => console.error("❌ Connection failed!", err));

app.use('/api', airlineRoutes);

app.listen(port, () => {
    console.log(`Server is running on port: ${port}`);
});
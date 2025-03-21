const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./Config/db');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

// Middlewares
app.use(cors());
app.use(express.json());

// Connect to MongoDB
connectDB();

// Routes
app.use('/api/contact', require('./Routes/Contact'));  // ✅ Contact routes
app.use('/api/messages', require('./Routes/Messages')); // ✅ Messages routes
app.use('/api/analytics', require('./Routes/Analytics'));


app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

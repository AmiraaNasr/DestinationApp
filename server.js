const express = require('express');
const cors = require('cors');
const connectDB = require('./connect_DB');

const app = express();

// Connect to MongoDB
connectDB();

// Middleware to allow frontend requests and parse JSON bodies
app.use(cors());
app.use(express.json());

// Routes
app.use('/destination', require('./routes/destinationRouter'));
app.use('/user', require('./routes/user'));

// Start the server
const PORT = 3000;
app.listen(PORT, (error) => {
  if (error) {
    console.log(error);
  } else {
    console.log(`Server is running on port ${PORT}`);
  }
});

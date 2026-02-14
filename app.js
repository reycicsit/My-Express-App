// Entry Point
const express = require('express'); // Import express
const app = express(); // Initialize the app
const PORT = 3000; // Define the port

const logger = require('./middlewares/logger');
app.use(logger);

const indexRouter = require('../my-app-express/routes/index'); // Import the route

app.use('/', indexRouter); // Use the route

app.get('/', (req, res) => {
    res.send('Hello, World');
}); // Define a basic route

app.listen(PORT, () => {
    console.log('Server is running on http://localhost:${PORT}');
}); // Start the server
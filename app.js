const express = require('express'); // Import express
const app = express(); // Initialize the app
const PORT = 3000; // Define the port

app.get('/', (req, res) => {
    res.send('Hello, World');
}); // Define a basic route

app.listen(PORT, (req, res) => {
    console.log('Server is running on http://localhost:${PORT}');
});
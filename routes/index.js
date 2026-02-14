const express = require('express');
const router = express.Router();
const { getHome } = require('../controllers/homeController');

router.get('/', (req, res) => {
    res.send('Hello from the router!')
}); // Define a route

router.get('/', getHome); // Use the controller

module.exports = router;
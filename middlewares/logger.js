const logger = (req, res) => {
    console.log(`${req.method} ${req.url}`);
    next(); // Pass control to the next middleware/route handler
};

module.exports = logger;
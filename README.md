# API: Development with Express

---

## Setup

    1. Node.js
    2. my-express-app directory
    3. npm init -y
    4. npm install express
    5. npm install --save-dev nodemon
    6. update package.json for nodemon

---

## Express App Structure

    1. Create the Entry Point
    2. Setup a basic express server
    3. npm start
    4. Visit localhost

---

## Folder Structure

    my-express-app/
    |
    |-----app.js                  # Entry point
    |-----package.json            # Project dependencies
    |-----package-lock.json       # Lock file for dependencies
    |-----routes/                 # Route definitions
    |   |-----index.js            # Example route file
    |-----controllers/            # Logic for handling requests
    |   |-----homeController.js   # Example controller
    |-----middlewares/            # Custom middleware
    |   |-----logger.js           # Example middleware
    |-----.env                    # Environment variables

### Setting up an Express server involves

    - Installing Node.js and Express
    - Creating a basic server with app.js
    - Organizing your app into modular folders (routes, controllers, middleware)
    - Adding middleware for tasks like logging
    
# Node.js Express API with Mongoose

This is a robust starter project for building RESTful APIs using Node.js, Express, and Mongoose. It includes essential features like user authentication with JSON Web Tokens (JWT), password hashing with bcrypt, request validation, and environment variable management.

---

## Table of Contents

- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [Project Structure](#project-structure)
- [API Endpoints](#api-endpoints)
- [Technologies Used](#technologies-used)
- [Contributing](#contributing)
- [License](#license)

## Prerequisites

Before you begin, ensure you have the following installed on your local machine:

- [Node.js](https://nodejs.org/en/) (v14.x or newer recommended)
- [npm](https://www.npmjs.com/) (comes with Node.js) or [Yarn](https://yarnpkg.com/)
- [MongoDB](https://www.mongodb.com/try/download/community) (or a MongoDB Atlas account)
- [Redis](https://redis.io/docs/getting-started/installation/) (required for BullMQ job queue)

## Installation

1.  **Clone the repository:**
    ```sh
    git clone <your-repository-url>
    cd mongoose
    ```

2.  **Install dependencies:**
    ```sh
    npm install
    ```

## Configuration

This project uses environment variables for configuration.

1.  Create a `.env` file in the root of the project:
    ```sh
    touch .env
    ```

2.  Add the necessary configuration variables to your `.env` file. You can use `.env.example` as a reference:

    ```env
    # .env.example

    # Server Port
    PORT=3001

    # MongoDB Connection URI 
    MONGODB_URI=mongodb://localhost:27017
    DATABASE=demo

    # JSON Web Token Secret
    JWT_SECRET=your_super_secret_jwt_key

    # Redis Connection URI
    REDIS_HOST=localhost
    REDIS_PORT=6379   
    
    ```

## Running the Application

You can run the server in two modes:

*   **Development Mode:**
    This uses `nodemon` to automatically restart the server when file changes are detected.
    ```sh
    npm run dev
    ```

*   **Production Mode:**
    This runs the application with `node`.
    ```sh
    npm start
    ```

The server will start on the port defined in your `.env` file (e.g., `http://localhost:3001`).

## Project Structure

A typical structure for this kind of project would be:

```
/src
├── /config         # Environment variables, DB connection
├── /controllers    # Route handlers, business logic
├── /middlewares    # Custom Express middleware (e.g., auth)
├── /models         # Mongoose models and schemas
├── /routes         # Express route definitions
├── /services       # Reusable business logic
├── /utils          # Utility functions
└── app.js          # Express app setup and main entry point
```

## API Endpoints

Here is a sample of how you can document your API routes.

### Auth Routes

*   **`POST /api/auth/signup`**: Register a new user.
*   **`POST /api/auth/signin`**: Log in a user and receive a JWT.

### Cart Routes (Protected)

*   **`GET /api/cart`**: Get the current user's cart.
*   **`POST /api/cart/items`**: Add an item to the cart.
    *   Body: `{ "productId": "...", "quantity": 1 }`
*   **`PUT /api/cart/items/:itemId`**: Update an item's quantity in the cart.
    *   Body: `{ "quantity": 2 }`
*   **`DELETE /api/cart/items/:itemId`**: Remove an item from the cart.

### Order Routes (Protected)

*   **`POST /api/orders/checkout`**: Create a new order from the user's cart.
*   **`POST /api/orders/:id/pay`**: Process payment for a pending order.
*   **`GET /api/orders`**: Get a list of the current user's orders with pagination.
    *   Query Params: `page`, `perPage`, `sortBy`, `sortOrder`
*   **`GET /api/orders/:id`**: Get details for a single order.

### Product Routes (Example)

*   **`GET /api/products`**: Get a list of all products.
*   **`GET /api/products/:id`**: Get a single product by its ID.
*   **`POST /api/products`**: Create a new product (Admin only).
*   **`PUT /api/products/:id`**: Update a product (Admin only).
*   **`DELETE /api/products/:id`**: Delete a product (Admin only).

### Admin Routes (Protected, Admin Only)

*   **`GET /api/admin/orders`**: Get a list of all orders across all users.
*   **`PUT /api/admin/orders/:id`**: Update the status of any order (e.g., 'shipped', 'delivered').


## Technologies Used

- **Node.js**: JavaScript runtime environment.
- **Express**: Web framework for Node.js.
- **Mongoose**: Object Data Modeling (ODM) library for MongoDB.
- **MongoDB**: NoSQL database.
- **BullMQ & Redis**: For managing background jobs and cron tasks.
- **JSON Web Token (JWT)**: For secure user authentication.
- **Bcrypt**: For password hashing.
- **Joi** & **express-validation**: For request data validation.
- **Dotenv**: For managing environment variables.
- **CORS**: For enabling Cross-Origin Resource Sharing.

## Contributing

Contributions are welcome! Please feel free to open an issue or submit a pull request.

## License

This project is licensed under the **ISC License**.

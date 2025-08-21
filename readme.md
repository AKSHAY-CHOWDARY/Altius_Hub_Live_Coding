# Altius Hub Backend

This is a Node.js backend API for managing users and products, built with Express and MongoDB (Mongoose).

## Features

- **User Registration & Login** (JWT authentication)
- **User Profile** (`/api/me`)
- **Product CRUD** (Create, Read, Update, Delete)
- **Role-based Access** (admin/user)
- **REST Client support** via `requests.http`

---

## API Endpoints

### Auth & User

- **Register:**  
  `POST /api/auth/register`  
  Request body:  
  ```json
  {
    "name": "Your Name",
    "email": "your@email.com",
    "password": "yourpassword"
  }
  ```
  Response: JWT token and user info.

- **Login:**  
  `POST /api/auth/login`  
  Request body:  
  ```json
  {
    "email": "your@email.com",
    "password": "yourpassword"
  }
  ```
  Response: JWT token and user info.

- **Get Current User:**  
  `GET /api/me`  
  Requires `Authorization: Bearer <token>` header.  
  Returns the authenticated user's info.

---

### Products

- **Get All Products:**  
  `GET /api/products`

- **Get Product by ID:**  
  `GET /api/products/:id`

- **Create Product:**  
  `POST /api/products`  
  Requires authentication.

- **Update Product:**  
  `PUT /api/products/:id`  
  Requires authentication.

- **Delete Product:**  
  `DELETE /api/products/:id`  
  Requires admin authentication which can only be set manually.

---

## How to Use

1. **Install dependencies:**
   ```
   npm install
   ```

2. **Set up `.env` file:**
   ```
   MONGO_URI=mongodb://localhost:27017/yourdbname
   JWT_SECRET=your_jwt_secret
   PORT=4000
   ```

3. **Start the server:**
   ```
   npm start
   ```

4. **Test endpoints:**
   - Use REST Client `requests.http`
   - Or use Postman

---

## Admin User

To test admin-only routes:
1. Register a user.
2. In MongoDB, update their role to `"admin"`:
   ```js
   db.users.updateOne({ email: "your@email.com" }, { $set: { role: "admin" } })
   ```
3. Login as admin and use the returned token for admin routes.

---

## `/me` Route

- Use `/api/me` to fetch the currently logged-in user's profile.
- Requires a valid JWT token in the `Authorization` header.


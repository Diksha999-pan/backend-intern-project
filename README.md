Tech Stack

| Layer     | Technology              |
|-----------|-------------------------|
| Runtime   | Node.js                 |
| Framework | Express.js              |
| Database  | MongoDB Atlas + Mongoose|
| Auth      | JWT + bcryptjs          |
| Frontend  | Vanilla JS, HTML, CSS   |
| API Tests | Thunder Client (VS Code)|


Setup Instructions

### 1. Clone the repository

git clone https://github.com/YOUR_USERNAME/backend-intern-project.git
cd backend-project

### 2. Install dependencies

npm install

### 3. Create `.env` file in root env
PORT=5000
MONGO_URI=your_mongodb_atlas_uri
JWT_SECRET=your_jwt_secret
JWT_EXPIRE=7d
```
4. Run the server

npm run dev       # development
npm start         # production


### 5. Open frontend
```
http://localhost:5000
```

          




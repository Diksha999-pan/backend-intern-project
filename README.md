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

##  API Endpoints

### Auth Routes — `/api/v1/auth`

| Method | Endpoint    | Access  | Description         |
|--------|-------------|---------|---------------------|
| POST   | /register   | Public  | Register new user   |
| POST   | /login      | Public  | Login + get token   |
| GET    | /me         | Private | Get logged in user  |

Task Routes — `/api/v1/tasks`

API Documentation (Thunder Client)

API testing was done using **Thunder Client** — a lightweight REST client
built directly into VS Code (an alternative to Postman/Swagger).

Sample Requests

**Register**
```json
POST http://localhost:5000/api/v1/auth/register
Body:
{
  "name": "Test User",
  "email": "test@example.com",
  "password": "123456",
  "role": "user"
}
**Login**
```json
POST http://localhost:5000/api/v1/auth/login
Body:
{
  "email": "test@example.com",
  "password": "123456"
}
```

**Create Task** *(requires token)*- use your login token for this
```json
POST http://localhost:5000/api/v1/tasks
Headers: Authorization: Bearer 
Body:
{
  "title": "My first task",
  "description": "Testing the API",
  "priority": "high",
  "status": "pending"
}

Scalability Note

This project is designed with scalability in mind. Here's how it can grow:

### 1. 🔀 Microservices Architecture
Currently a monolith. Can be split into independent services:
- **Auth Service** — handles all authentication
- **Task Service** — handles CRUD operations
- **Notification Service** — email/SMS alerts
- Each service deployed independently and communicates via REST or message queues (RabbitMQ / Kafka)

### 2. ⚡ Caching with Redis
- Cache frequently accessed data (e.g. GET /tasks) in Redis
- Reduces MongoDB read load significantly
- Set TTL (time-to-live) so cache auto-refreshes

 3. ⚖️ Load Balancing
- Deploy multiple instances of the Node.js server
- Use **NGINX** or **AWS Elastic Load Balancer** to distribute traffic
- Stateless JWT auth makes this easy — no session stickiness needed

### 4. 🐳 Docker & Deployment
- Containerize with Docker for consistent environments
- Use **Docker Compose** for local dev (app + MongoDB + Redis)
- Deploy to **Railway / Render / AWS EC2**

### 5. 📊 Database Scaling
- MongoDB Atlas supports **auto-scaling** and **replica sets**
- Add **indexes** on frequently queried fields:
```js
UserSchema.index({ email: 1 });
TaskSchema.index({ createdBy: 1, status: 1 });
# Local Tour Guide Finder — MERN

Full-stack directory of local tour guides with public listing and admin panel.

## Quickstart

### 1) Server
```bash
cd server && cp .env.example .env
# fill MONGO_URI and JWT_SECRET
npm i
npm run dev
# seed demo data
npm run seed
```

### 2) Client
```bash
cd client && cp .env.example .env
npm i
npm run dev
```
- Client at http://localhost:5173
- API at http://localhost:4000/api

### Create admin
Use Postman:
```
POST http://localhost:4000/api/auth/register
{ "name": "Admin", "email": "admin@demo.com", "password": "Admin@123" }
```
Then login at `/admin`.

# GMC MERN Azure Checkpoint

A full-stack MERN application (MongoDB Atlas · Express · React · Node.js) deployed on **Microsoft Azure App Service**.

---

## Project Structure

```
gmc-mern-azure/
├── client/                 ← React frontend (Create React App)
│   ├── src/
│   │   ├── App.js          ← Root component (CRUD state management)
│   │   ├── api.js          ← fetch wrapper for all backend calls
│   │   └── components/
│   │       ├── UserForm.js ← Controlled add/edit form
│   │       └── UserList.js ← User table with edit/delete actions
│   └── package.json        ← proxy → http://localhost:5000 (dev only)
│
├── server/                 ← Express backend
│   ├── config/
│   │   └── .env            ← Local env vars (never commit to git)
│   ├── models/
│   │   └── User.js         ← Mongoose schema + model
│   ├── routes/
│   │   └── users.js        ← /api/users CRUD router
│   └── index.js            ← App entry point
│
├── .deployment             ← Tells Azure Kudu to deploy from /server
├── deploy.sh               ← Build + bundle + push script
└── README.md
```

---

## Local Development

### Prerequisites
- Node.js ≥ 18
- A MongoDB Atlas cluster (free tier is fine)

### 1. Backend

```bash
cd server
cp config/.env.example config/.env   # then fill in your MONGO_URI
npm install
npm start                             # runs on http://localhost:5000
```

### 2. Frontend

```bash
cd client
npm install
npm start                             # runs on http://localhost:3000
                                      # /api/* requests are proxied to :5000
```

---

## Azure Deployment

### One-time setup

1. **MongoDB Atlas** — create a free cluster at [cloud.mongodb.com](https://cloud.mongodb.com).  
   Whitelist `0.0.0.0/0` (or your Azure outbound IPs) under Network Access.

2. **Azure Web App** — in the Portal:
   - *Create a resource → Web → Web App*
   - Runtime: **Node 18 LTS**
   - OS: Linux
   - Deployment source: **GitHub** (recommended) or Local Git

3. **Application Settings** (Configuration tab in Azure Portal):

   | Name | Value |
   |------|-------|
   | `MONGO_URI` | `mongodb+srv://user:pass@cluster.mongodb.net/gmc_mern?retryWrites=true&w=majority` |
   | `PORT` | `8080` (Azure sets this automatically — leave blank) |
   | `CLIENT_ORIGIN` | `https://<your-app>.azurewebsites.net` |

4. **Startup command** (Configuration → General settings):
   ```
   node index.js
   ```

### Deploy

```bash
# From repo root:
./deploy.sh
```

This script:
1. Installs React deps
2. Runs `npm run build` → `client/build/`
3. Copies build into `server/public/` (Express serves it as static files)
4. Commits and pushes → triggers Azure auto-deploy

### Health check

```
GET https://<your-app>.azurewebsites.net/api/health
```

---

## API Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users` | Return all users |
| POST | `/api/users` | Create a new user |
| PUT | `/api/users/:id` | Update a user by ID |
| DELETE | `/api/users/:id` | Delete a user by ID |
| GET | `/api/health` | Server health check |

### Example request (POST)
```json
POST /api/users
{
  "name": "Alice",
  "email": "alice@example.com",
  "age": 28
}
```

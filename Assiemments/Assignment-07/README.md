# Assignment 07 — MongoDB Setup (`studentDB` & `students` Collection)

**Course:** FSD Workshop-I (`25VA351`) — B.Tech Semester III (CSE-25)

## Objective
Install MongoDB locally (or use MongoDB Atlas) and create a new database named **`studentDB`** with a collection named **`students`**.

## Folder Structure
```text
Assignment-07/
├── .env.example          # Environment configuration template
├── .gitignore
├── mongosh-commands.js   # Direct MongoDB Shell (mongosh) commands
├── package.json
├── package-lock.json
├── README.md
└── setup.js              # Node.js MongoDB driver verification & setup script
```

## Option A: Install MongoDB Locally on Windows
1. Download **MongoDB Community Server** from https://www.mongodb.com/try/download/community (select Windows x64 MSI).
2. Run the installer and keep **Install MongoDB as a Service** and **Install MongoDB Compass** checked.
3. Download and install **MongoDB Shell (`mongosh`)** from https://www.mongodb.com/try/download/shell (if not already bundled).
4. Verify the installation in PowerShell:
   ```powershell
   mongod --version
   mongosh --version
   Get-Service -Name MongoDB
   ```
5. Start the service if stopped:
   ```powershell
   Start-Service -Name MongoDB
   ```

## Option B: Use MongoDB Atlas (Cloud)
1. Create a free account at https://www.mongodb.com/atlas.
2. Deploy a free **M0** cluster.
3. Create a database user under **Database Access**.
4. Whitelist your IP (or `0.0.0.0/0` for development) under **Network Access**.
5. Copy the connection string (`mongodb+srv://...`) from **Connect → Drivers**.
6. Copy `.env.example` to `.env` and paste your URI into `MONGODB_URI`.

## Create `studentDB` & `students` Collection

### Method 1: Using `mongosh`
```bash
mongosh
```
Then run the commands in [`mongosh-commands.js`](./mongosh-commands.js):
```javascript
use studentDB
db.createCollection("students")
show collections
```

### Method 2: Using Node.js Script (`setup.js`)
```bash
npm install
cp .env.example .env   # On PowerShell: Copy-Item .env.example .env
npm start
```

### Expected Output (when MongoDB is running)
```text
Connecting to MongoDB at mongodb://127.0.0.1:27017 ...
Connected to MongoDB successfully.
Created database "studentDB" and collection "students".
Ensured unique index on "rollNo".

Database Verification:
- Database   : studentDB
- Collections: students
- Documents  : 0
```

> **Note:** In MongoDB, `studentDB` only appears in `show dbs` once it contains at least one document (done in Assignment 08).

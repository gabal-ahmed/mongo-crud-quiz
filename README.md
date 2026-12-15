# MongoDB Connection and CRUD Operations (Quiz)

**Course:** Big Data Management | Node.js + MongoDB (Mongoose)  
**Section:** 8  
**Due date:** 16/12/2026

## Description
A Node.js program that connects to a MongoDB database using **Mongoose** and performs the four **CRUD** operations (Create, Read, Update, Delete) on a `students` collection. All database operations use `async/await`.

## Project Structure
```
mongo-crud-quiz/
├── index.js            # Connects to MongoDB and runs CRUD demo
├── models/
│   └── Student.js      # Mongoose schema/model (students collection)
├── package.json
├── .gitignore
└── README.md
```

## Requirements
- [Node.js](https://nodejs.org/) (v18+ recommended)
- [MongoDB](https://www.mongodb.com/try/download/community) running locally, **or** a MongoDB Atlas connection string

## Setup & Run
1. Open a terminal in this folder:
   ```bash
   cd mongo-crud-quiz
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Make sure MongoDB is running locally (default: `mongodb://127.0.0.1:27017`).
4. Run the program:
   ```bash
   npm start
   ```
   Or directly:
   ```bash
   node index.js
   ```

### Using a custom connection string (optional)
Set the `MONGO_URI` environment variable before running:

**PowerShell:**
```powershell
$env:MONGO_URI="mongodb://127.0.0.1:27017/quizDB"; npm start
```

**Command Prompt:**
```cmd
set MONGO_URI=mongodb://127.0.0.1:27017/quizDB && npm start
```

## What the program demonstrates
| Operation | Mongoose method(s) used | What it does |
|---|---|---|
| **Connect** | `mongoose.connect()` | Connects to MongoDB (`quizDB`) |
| **Create** | `Student.create()`, `Student.insertMany()` | Inserts one student, then multiple students |
| **Read** | `Student.find()`, `Student.findOne()`, `Student.findById()` | Reads all, one by condition, one by ID |
| **Update** | `Student.findByIdAndUpdate()`, `Student.updateMany()` | Updates one by ID and many by condition |
| **Delete** | `Student.findByIdAndDelete()`, `Student.deleteMany()` | Deletes one by ID and many by condition |

The script clears the `students` collection at the start so it produces the same result on every run, then prints the collection state after each CRUD phase and closes the connection.

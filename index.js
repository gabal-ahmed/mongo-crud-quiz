const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const Student = require('./models/Student');

// Load .env (if present) so MONGO_URI works without setting it manually.
const envPath = path.join(__dirname, '.env');
if (fs.existsSync(envPath)) {
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (!match || process.env[match[1]]) continue;
    let value = match[2].trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    process.env[match[1]] = value;
  }
}

// MongoDB connection string.
// Default uses a local MongoDB instance and a database named "quizDB".
// You can override it by setting the MONGO_URI environment variable.
let MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/quizDB';
// Ensure the URI includes a database name (Atlas URIs in .env may omit it).
if (MONGO_URI.startsWith('mongodb+srv://') && !/mongodb\.net\/[^?]/.test(MONGO_URI)) {
  MONGO_URI = MONGO_URI.replace('mongodb.net', 'mongodb.net/quizDB');
}

// 1) CONNECT to MongoDB using Mongoose
async function connectDB() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB:', MONGO_URI);
  } catch (error) {
    console.error('MongoDB connection failed:', error.message);
    process.exit(1);
  }
}

// 2) CREATE - insert documents into the collection
async function createStudents() {
  console.log('\n=== CREATE ===');

  // Create a single document
  const student = await Student.create({
    name: 'Ahmed Ali',
    age: 20,
    major: 'Computer Science',
    gpa: 3.5
  });
  console.log('Created one student:', student.toObject());

  // Create multiple documents
  const moreStudents = await Student.insertMany([
    { name: 'Sara Mohamed', age: 22, major: 'Information Systems', gpa: 3.8 },
    { name: 'Omar Hassan', age: 21, major: 'Data Science', gpa: 3.2 },
    { name: 'Mona Adel', age: 23, major: 'Computer Science', gpa: 3.1 }
  ]);
  console.log(`Inserted ${moreStudents.length} more students.`);

  return student._id; // return the id so we can use it in update/delete
}

// 3) READ - fetch documents from the collection
async function readStudents() {
  console.log('\n=== READ ===');

  // Read all documents
  const allStudents = await Student.find();
  console.log(`Found ${allStudents.length} student(s):`);
  allStudents.forEach((s) => {
    console.log(
      `- ${s._id} | ${s.name} | Age: ${s.age} | Major: ${s.major} | GPA: ${s.gpa}`
    );
  });

  // Read a single document by condition
  const oneStudent = await Student.findOne({ major: 'Information Systems' });
  console.log('\nfindOne (major = Information Systems):');
  console.log(oneStudent ? oneStudent.toObject() : 'No student found');

  // Read a single document by ID (example using the first result)
  if (allStudents.length > 0) {
    const byId = await Student.findById(allStudents[0]._id);
    console.log('\nfindById (first student):', byId ? byId.name : 'Not found');
  }

  return allStudents;
}

// 4) UPDATE - modify existing documents
async function updateStudents(targetId) {
  console.log('\n=== UPDATE ===');

  // Update one document by ID
  const updatedStudent = await Student.findByIdAndUpdate(
    targetId,
    { $set: { gpa: 3.9, major: 'Software Engineering' } },
    { new: true, runValidators: true } // return the updated document
  );
  console.log('findByIdAndUpdate result:', updatedStudent ? updatedStudent.toObject() : null);

  // Update many documents matching a condition
  const updateResult = await Student.updateMany(
    { gpa: { $lt: 3.5 } },
    { $set: { major: 'General Studies' } }
  );
  console.log(
    `updateMany (gpa < 3.5): matched=${updateResult.matchedCount}, modified=${updateResult.modifiedCount}`
  );
}

// 5) DELETE - remove documents
async function deleteStudents(targetId) {
  console.log('\n=== DELETE ===');

  // Delete one document by ID
  const deletedStudent = await Student.findByIdAndDelete(targetId);
  console.log(
    'findByIdAndDelete result:',
    deletedStudent ? `Deleted ${deletedStudent.name}` : 'No document deleted'
  );

  // Delete many documents matching a condition
  const deleteResult = await Student.deleteMany({ major: 'General Studies' });
  console.log(`deleteMany (major = General Studies): deletedCount=${deleteResult.deletedCount}`);
}

// Main function: runs the full CRUD demo in order
async function main() {
  await connectDB();

  try {
    // Clear the collection so the demo produces the same result every run.
    await Student.deleteMany({});
    console.log('Cleared "students" collection for a clean demo run.');

    const createdId = await createStudents();
    await readStudents();
    await updateStudents(createdId);

    console.log('\n--- After UPDATE ---');
    await readStudents();

    await deleteStudents(createdId);

    console.log('\n--- After DELETE ---');
    await readStudents();

    console.log('\nAll CRUD operations completed successfully.');
  } catch (error) {
    console.error('Error during CRUD operations:', error);
  } finally {
    // Always close the connection
    await mongoose.connection.close();
    console.log('MongoDB connection closed.');
  }
}

main();

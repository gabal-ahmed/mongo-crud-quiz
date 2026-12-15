const mongoose = require("mongoose");
const Student = require("./models/Student");

let MONGO_URI =
  process.env.MONGO_URI ||
  "mongodb+srv://abogabalahmed44_db_user:vT3YVx6YQx2zRM83@cluster.cvhaqpf.mongodb.net";
if (
  MONGO_URI.startsWith("mongodb+srv://") &&
  !/mongodb\.net\/[^?]/.test(MONGO_URI)
) {
  MONGO_URI = MONGO_URI.replace("mongodb.net", "mongodb.net/quizDB");
}

async function connectDB() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("Connected to MongoDB:", MONGO_URI);
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  }
}

async function createStudents() {
  console.log("\n=== CREATE ===");

  const student = await Student.create({
    name: "Ahmed Ali",
    age: 20,
    major: "Computer Science",
    gpa: 3.5,
  });
  console.log("Created one student:", student.toObject());

  const moreStudents = await Student.insertMany([
    { name: "Sara Mohamed", age: 22, major: "Information Systems", gpa: 3.8 },
    { name: "Omar Hassan", age: 21, major: "Data Science", gpa: 3.2 },
    { name: "Mona Adel", age: 23, major: "Computer Science", gpa: 3.1 },
  ]);
  console.log(`Inserted ${moreStudents.length} more students.`);
}

async function readStudents() {
  console.log("\n=== READ ===");

  const allStudents = await Student.find();
  console.log(`Found ${allStudents.length} student(s):`);
  allStudents.forEach((s) => {
    console.log(
      `- ${s._id} | ${s.name} | Age: ${s.age} | Major: ${s.major} | GPA: ${s.gpa}`,
    );
  });

  const oneStudent = await Student.findOne({ major: "Information Systems" });
  console.log("\nfindOne (major = Information Systems):");
  console.log(oneStudent ? oneStudent.toObject() : "No student found");

  if (allStudents.length > 0) {
    const byId = await Student.findById(allStudents[0]._id);
    console.log("\nfindById (first student):", byId ? byId.name : "Not found");
  }

  return allStudents;
}

async function updateStudents(targetId) {
  console.log("\n=== UPDATE ===");

  const updatedStudent = await Student.findByIdAndUpdate(
    targetId,
    { $set: { gpa: 3.9, major: "Software Engineering" } },
    { new: true, runValidators: true },
  );
  console.log(
    "findByIdAndUpdate result:",
    updatedStudent ? updatedStudent.toObject() : null,
  );

  const updateResult = await Student.updateMany(
    { gpa: { $lt: 3.5 } },
    { $set: { major: "General Studies" } },
  );
  console.log(
    `updateMany (gpa < 3.5): matched=${updateResult.matchedCount}, modified=${updateResult.modifiedCount}`,
  );
}

async function deleteStudents(targetId) {
  console.log("\n=== DELETE ===");

  const deletedStudent = await Student.findByIdAndDelete(targetId);
  console.log(
    "findByIdAndDelete result:",
    deletedStudent ? `Deleted ${deletedStudent.name}` : "No document deleted",
  );

  const deleteResult = await Student.deleteMany({ major: "General Studies" });
  console.log(
    `deleteMany (major = General Studies): deletedCount=${deleteResult.deletedCount}`,
  );
}

async function main() {
  await connectDB();

  try {
    await Student.deleteMany({});
    console.log('Cleared "students" collection for a clean demo run.');

    const createdId = await createStudents();
    await readStudents();
    await updateStudents(createdId);

    console.log("\n--- After UPDATE ---");
    await readStudents();

    await deleteStudents(createdId);

    console.log("\n--- After DELETE ---");
    await readStudents();

    console.log("\nAll CRUD operations completed successfully.");
  } catch (error) {
    console.error("Error during CRUD operations:", error);
  } finally {
    await mongoose.connection.close();
    console.log("MongoDB connection closed.");
  }
}

main();

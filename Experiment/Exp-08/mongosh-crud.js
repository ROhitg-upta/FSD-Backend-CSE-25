// Experiment 8: MongoDB Shell (mongosh) CRUD Operations
// Run directly with: mongosh --file mongosh-crud.js
// (Interactive shell equivalent: use studentDB)

const studentDB = db.getSiblingDB("studentDB");

// 1. Insert 5 student records
print("=== 1. insertMany (5 students) ===");
studentDB.students.insertMany([
  {
    name: "Rohit Kumar Gupta",
    rollNo: "2503201000942",
    age: 20,
    course: "B.Tech",
    branch: "CSE",
    email: "rohit.25b01010675@abes.ac.in"
  },
  {
    name: "Aarav Sharma",
    rollNo: "2503201000901",
    age: 19,
    course: "B.Tech",
    branch: "CSE",
    email: "aarav.sharma@example.edu"
  },
  {
    name: "Priya Verma",
    rollNo: "2503201000914",
    age: 21,
    course: "B.Tech",
    branch: "CSE",
    email: "priya.verma@example.edu"
  },
  {
    name: "Kabir Singh",
    rollNo: "2503201000928",
    age: 22,
    course: "B.Tech",
    branch: "IT",
    email: "kabir.singh@example.edu"
  },
  {
    name: "Ananya Patel",
    rollNo: "2503201000935",
    age: 23,
    course: "B.Tech",
    branch: "CSE-DS",
    email: "ananya.patel@example.edu"
  }
]);

// 2. Find all students older than 20
print("\n=== 2. find students older than 20 ===");
printjson(studentDB.students.find({ age: { $gt: 20 } }).toArray());

// 3. Update a student's age using $set
print("\n=== 3. updateOne using $set ===");
printjson(
  studentDB.students.updateOne(
    { rollNo: "2503201000942" },
    { $set: { age: 21 } }
  )
);

// 4. Delete one student
print("\n=== 4. deleteOne ===");
printjson(studentDB.students.deleteOne({ rollNo: "2503201000901" }));

// 5. Display remaining students
print("\n=== Final Documents ===");
printjson(studentDB.students.find().toArray());

// Experiment 7: MongoDB Shell (mongosh) Commands
// Run directly with: mongosh --file mongosh-commands.js
// (Interactive shell equivalent: use studentDB)

// 1. Select (or create) the studentDB database
const studentDB = db.getSiblingDB("studentDB");

// 2. Create the students collection explicitly with schema validation
studentDB.createCollection("students", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["name", "age", "rollNo", "course"],
      properties: {
        name: { bsonType: "string" },
        age: { bsonType: "int", minimum: 15, maximum: 100 },
        rollNo: { bsonType: "string" },
        course: { bsonType: "string" },
        email: { bsonType: "string" }
      }
    }
  }
});

// 3. Ensure unique index on rollNo
studentDB.students.createIndex({ rollNo: 1 }, { unique: true });

// 4. Verify the collection
print("Collections in studentDB:", studentDB.getCollectionNames());
print("Document count:", studentDB.students.countDocuments());

// Note: In MongoDB, `studentDB` appears in `show dbs` once at least
// one document is inserted (performed in Experiment 8).

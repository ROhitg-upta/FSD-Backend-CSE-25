import 'dotenv/config';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { MongoClient } from 'mongodb';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017';
const DB_NAME = process.env.DB_NAME || 'studentDB';
const COLLECTION_NAME = process.env.COLLECTION_NAME || 'students';
const SHOULD_RESET = process.argv.includes('--reset');

function loadSampleStudents() {
  const filePath = path.join(__dirname, 'data', 'students.json');
  return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

async function runCrudDemo() {
  const client = new MongoClient(MONGODB_URI, {
    serverSelectionTimeoutMS: 5000
  });

  try {
    await client.connect();
    console.log(`Connected to MongoDB (${DB_NAME}.${COLLECTION_NAME}).`);

    const db = client.db(DB_NAME);
    const students = db.collection(COLLECTION_NAME);
    const sampleData = loadSampleStudents();
    const sampleRollNos = sampleData.map((s) => s.rollNo);

    if (SHOULD_RESET) {
      const cleanup = await students.deleteMany({ rollNo: { $in: sampleRollNos } });
      console.log(`Reset mode: removed ${cleanup.deletedCount} existing sample record(s).\n`);
    }

    // 1. CREATE — Insert 5 student records
    console.log('--- Step 1: Insert 5 Student Records ---');
    const existingCount = await students.countDocuments({ rollNo: { $in: sampleRollNos } });

    if (existingCount === 0) {
      const insertResult = await students.insertMany(sampleData);
      console.log(`Inserted ${insertResult.insertedCount} students successfully.`);
    } else {
      console.log(
        `Skipped insertMany: ${existingCount} sample record(s) already exist. Run "npm run reset-run" for a fresh demo.`
      );
    }

    // 2. READ — Find all students older than 20
    console.log('\n--- Step 2: Find All Students Older Than 20 ($gt: 20) ---');
    const olderThan20 = await students
      .find({ age: { $gt: 20 } }, { projection: { _id: 0, name: 1, rollNo: 1, age: 1, branch: 1 } })
      .sort({ age: 1 })
      .toArray();
    console.table(olderThan20);

    // 3. UPDATE — Update a student's age using $set
    console.log('\n--- Step 3: Update Rohit Kumar Gupta\'s Age Using $set ---');
    const targetRollNo = '2503201000942';
    const updateResult = await students.updateOne(
      { rollNo: targetRollNo },
      { $set: { age: 21 } }
    );
    console.log(
      `Matched: ${updateResult.matchedCount}, Modified: ${updateResult.modifiedCount}`
    );

    const updatedStudent = await students.findOne(
      { rollNo: targetRollNo },
      { projection: { _id: 0, name: 1, rollNo: 1, age: 1, course: 1 } }
    );
    console.log('Updated document:', updatedStudent);

    // 4. DELETE — Delete one student
    console.log('\n--- Step 4: Delete One Student (Aarav Sharma) ---');
    const deleteResult = await students.deleteOne({ rollNo: '2503201000901' });
    console.log(`Deleted count: ${deleteResult.deletedCount}`);

    // Final verification
    console.log('\n--- Final Collection Snapshot ---');
    const remaining = await students
      .find({}, { projection: { _id: 0, name: 1, rollNo: 1, age: 1, branch: 1 } })
      .sort({ rollNo: 1 })
      .toArray();
    console.table(remaining);
    console.log(`Total remaining documents: ${remaining.length}`);
  } catch (error) {
    console.error('\nCRUD operation failed:', error.message);
    console.error(
      'Tip: Ensure MongoDB is running locally or configure MONGODB_URI in .env'
    );
    process.exitCode = 1;
  } finally {
    await client.close();
  }
}

runCrudDemo();

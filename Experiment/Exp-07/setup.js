import 'dotenv/config';
import { MongoClient } from 'mongodb';

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017';
const DB_NAME = process.env.DB_NAME || 'studentDB';
const COLLECTION_NAME = process.env.COLLECTION_NAME || 'students';

async function setupDatabase() {
  const client = new MongoClient(MONGODB_URI, {
    serverSelectionTimeoutMS: 5000
  });

  try {
    console.log(`Connecting to MongoDB at ${MONGODB_URI.replace(/\/\/[^@]+@/, '//<credentials>@')} ...`);
    await client.connect();
    console.log('Connected to MongoDB successfully.');

    const db = client.db(DB_NAME);

    // Check whether the collection already exists
    const existing = await db.listCollections({ name: COLLECTION_NAME }).toArray();

    if (existing.length === 0) {
      await db.createCollection(COLLECTION_NAME, {
        validator: {
          $jsonSchema: {
            bsonType: 'object',
            required: ['name', 'age', 'rollNo', 'course'],
            properties: {
              name: {
                bsonType: 'string',
                description: 'Student full name is required and must be a string'
              },
              age: {
                bsonType: 'int',
                minimum: 15,
                maximum: 100,
                description: 'Student age must be an integer between 15 and 100'
              },
              rollNo: {
                bsonType: 'string',
                description: 'University roll number is required and must be a string'
              },
              course: {
                bsonType: 'string',
                description: 'Course name is required and must be a string'
              },
              email: {
                bsonType: 'string',
                description: 'Optional email address string'
              }
            }
          }
        }
      });
      console.log(`Created database "${DB_NAME}" and collection "${COLLECTION_NAME}".`);
    } else {
      console.log(`Collection "${DB_NAME}.${COLLECTION_NAME}" already exists.`);
    }

    // Create a unique index on rollNo to prevent duplicate student entries
    await db.collection(COLLECTION_NAME).createIndex({ rollNo: 1 }, { unique: true });
    console.log('Ensured unique index on "rollNo".');

    // Verify collections and document count
    const collections = await db.listCollections().toArray();
    const count = await db.collection(COLLECTION_NAME).countDocuments();

    console.log('\nDatabase Verification:');
    console.log(`- Database   : ${DB_NAME}`);
    console.log(`- Collections: ${collections.map((c) => c.name).join(', ')}`);
    console.log(`- Documents  : ${count}`);
  } catch (error) {
    console.error('\nMongoDB setup failed:', error.message);
    console.error(
      'Tip: Ensure local MongoDB service is running (mongod) OR set MONGODB_URI to your MongoDB Atlas URI in .env'
    );
    process.exitCode = 1;
  } finally {
    await client.close();
  }
}

setupDatabase();

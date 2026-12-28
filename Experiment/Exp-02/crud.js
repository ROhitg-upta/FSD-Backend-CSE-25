import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.join(__dirname, 'data');
const FILE_PATH = path.join(DATA_DIR, 'student.txt');

async function runFsCrud() {
  try {
    // Ensure working directory exists
    await fs.mkdir(DATA_DIR, { recursive: true });

    // 1. CREATE — Write initial content to file
    console.log('=== 1. CREATE (writeFile) ===');
    const initialContent = 'Name: Rohit Kumar Gupta\nRoll No: 2503201000942\nCourse: B.Tech CSE-25\n';
    await fs.writeFile(FILE_PATH, initialContent, 'utf8');
    console.log(`Created file: ${FILE_PATH}`);

    // 2. READ — Read the file contents
    console.log('\n=== 2. READ (readFile) ===');
    const contentAfterCreate = await fs.readFile(FILE_PATH, 'utf8');
    console.log(contentAfterCreate.trim());

    // 3. UPDATE — Append new data to the file
    console.log('\n=== 3. UPDATE (appendFile) ===');
    await fs.appendFile(FILE_PATH, 'Subject: FSD Workshop-I (25VA351)\n', 'utf8');
    const contentAfterUpdate = await fs.readFile(FILE_PATH, 'utf8');
    console.log('Updated content:');
    console.log(contentAfterUpdate.trim());

    // 4. DELETE — Remove the file
    console.log('\n=== 4. DELETE (unlink) ===');
    await fs.unlink(FILE_PATH);
    console.log(`Deleted file: ${FILE_PATH}`);

    // Verify deletion
    try {
      await fs.access(FILE_PATH);
      console.log('Warning: File still exists.');
    } catch {
      console.log('Verification passed: File no longer exists.');
    }

    // Remove empty temporary data folder
    await fs.rmdir(DATA_DIR);
  } catch (error) {
    console.error('File CRUD operation failed:', error.message);
    process.exitCode = 1;
  }
}

runFsCrud();

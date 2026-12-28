// Day 07 — File Module (fs/promises) Full CRUD Operations

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const filePath = path.join(__dirname, 'student.txt');

// 1. CREATE
async function createFile() {
  await fs.writeFile(
    filePath,
    'Name: Rohit Kumar Gupta\nRoll No: 2503201000942\nCourse: B.Tech CSE-25',
    'utf8'
  );
  console.log('1. File created successfully.');
}

// 2. READ
async function readFile(label = '2. File Content:') {
  const data = await fs.readFile(filePath, 'utf8');
  console.log(`\n${label}\n${data}`);
}

// 3. UPDATE
async function updateFile() {
  await fs.appendFile(filePath, '\nCollege: ABES Engineering College', 'utf8');
  console.log('\n3. File updated successfully.');
}

// 4. DELETE
async function deleteFile() {
  await fs.unlink(filePath);
  console.log('\n4. File deleted successfully.');
}

async function main() {
  try {
    await createFile();
    await readFile();
    await updateFile();
    await readFile('Updated File Content:');
    await deleteFile();
  } catch (error) {
    console.error('Error:', error.message);
    process.exitCode = 1;
  }
}

main();

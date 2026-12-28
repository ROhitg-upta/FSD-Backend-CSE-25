// Day 06 — File Module (fs) Callback-Based CRUD Operations
// Fixed: ESM import instead of require(), sequential callbacks (no race condition), full CRUD

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const filePath = path.join(__dirname, 'myfile.txt');

// 1. CREATE
fs.writeFile(
  filePath,
  'This is created using fs.writeFile(filePath, content, callback).',
  'utf8',
  (writeErr) => {
    if (writeErr) {
      console.error('Create error:', writeErr.message);
      process.exitCode = 1;
      return;
    }
    console.log('1. File created successfully.');

    // 2. READ
    fs.readFile(filePath, 'utf8', (readErr, data) => {
      if (readErr) {
        console.error('Read error:', readErr.message);
        process.exitCode = 1;
        return;
      }
      console.log('2. File content:', data);

      // 3. UPDATE
      fs.appendFile(filePath, '\nUpdated using fs.appendFile().', 'utf8', (appendErr) => {
        if (appendErr) {
          console.error('Update error:', appendErr.message);
          process.exitCode = 1;
          return;
        }
        console.log('3. File updated successfully.');

        // Read updated content
        fs.readFile(filePath, 'utf8', (readUpdatedErr, updatedData) => {
          if (readUpdatedErr) {
            console.error('Read updated error:', readUpdatedErr.message);
            process.exitCode = 1;
            return;
          }
          console.log('   Updated content:', updatedData);

          // 4. DELETE (cleanup so repo stays clean)
          fs.unlink(filePath, (unlinkErr) => {
            if (unlinkErr) {
              console.error('Delete error:', unlinkErr.message);
              process.exitCode = 1;
              return;
            }
            console.log('4. File deleted successfully.');
          });
        });
      });
    });
  }
);

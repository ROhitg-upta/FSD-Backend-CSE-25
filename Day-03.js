// Day 03 — Async/Await & Loading JSON Data (works in both Node.js and Browser)

// 1. Promise: Assignment submission status
function checkAssignmentSubmission(assignmentSubmitted = true) {
  return new Promise((resolve, reject) => {
    if (assignmentSubmitted) {
      resolve('Assignment submitted');
    } else {
      reject(new Error('Submission failed'));
    }
  });
}

// 2. Cross-environment loader for studentdata.json
async function loadStudentData() {
  console.log('2: Loading studentdata.json...');

  if (typeof window === 'undefined') {
    // Node.js environment
    const [{ readFile }, { fileURLToPath }, path] = await Promise.all([
      import('node:fs/promises'),
      import('node:url'),
      import('node:path')
    ]);
    const dir = path.dirname(fileURLToPath(import.meta.url));
    const raw = await readFile(path.join(dir, 'studentdata.json'), 'utf8');
    console.log('3: Loaded from local filesystem (status 200)');
    return JSON.parse(raw);
  }

  // Browser environment (requires serving over HTTP)
  const response = await fetch('./studentdata.json');
  console.log(`3: Fetch status = ${response.status}`);
  if (!response.ok) {
    throw new Error(`HTTP error ${response.status}`);
  }
  return response.json();
}

async function main() {
  console.log('1: Start');

  try {
    const submissionMessage = await checkAssignmentSubmission(true);
    console.log(`Submission check: ${submissionMessage}`);

    const students = await loadStudentData();
    console.log(`4: Loaded ${students.length} student records.`);
    console.log('First record:', students[0]);
  } catch (err) {
    console.error('Error:', err.message);
  }

  console.log('5: Finished');
}

main();

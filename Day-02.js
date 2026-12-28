// Day 02 — Callbacks & Promises in JavaScript

// 1. Callback functions
function sayHi() {
  console.log('Callback 1: Hi from sayHi()');
}

function sayHello() {
  console.log('Callback 2: Hello from sayHello()');
}

function executeWithCallback(n1, n2, cb) {
  console.log(`Adding ${n1} + ${n2} = ${n1 + n2}`);
  if (typeof cb === 'function') cb();
}

executeWithCallback(10, 20, sayHi);
executeWithCallback(5, 15, sayHello);
executeWithCallback(2, 3, () => {
  console.log('Callback 3: Anonymous callback executed');
});

// 2. Resolved Promise example
const promiseOne = new Promise((resolve) => {
  console.log('\nPromise 1: Passing data...');
  resolve('Promise 1 resolved successfully.');
});

promiseOne
  .then((result) => console.log(result))
  .catch((error) => console.error(error));

// 3. Asynchronous Promise (fixed condition so true resolves and false rejects)
function runAsyncTask(isSuccess) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log('\nPromise 2: Asynchronous task finished');
      if (isSuccess) {
        resolve('Task succeeded with valid user data.');
      } else {
        reject(new Error('ERROR: undefined data received.'));
      }
    }, 300);
  });
}

runAsyncTask(true)
  .then((result) => console.log('Resolved:', result))
  .catch((error) => console.log('Rejected:', error.message));

runAsyncTask(false)
  .then((result) => console.log('Resolved:', result))
  .catch((error) => console.log('Rejected:', error.message));

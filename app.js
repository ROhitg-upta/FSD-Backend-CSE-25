// Functions in JavaScript: Synchronous, Asynchronous, Arrow, and Callbacks

// 1. Synchronous function
function greetSync() {
  console.log('1. Synchronous JavaScript function executed.');
}
greetSync();

// 2. Function with parameters & `arguments` object (regular function)
function sumNumbers(n1, n2) {
  console.log(`2. Sum of ${n1} + ${n2} = ${n1 + n2}`);
  console.log('   Arguments count:', arguments.length);
  return n1 + n2;
}
const a = 10;
const b = 20;
sumNumbers(a, b);

// 3. Arrow function using rest parameters (arrow functions have no own `arguments` binding)
const logArgs = (...args) => {
  console.log('3. Arrow function rest args:', args);
};
logArgs('FSD', 'CSE-25', 2503201000942);

// 4. Higher-order function (function passed as argument / callback)
function calculateAndReport(x, y, formatter) {
  const result = x * y;
  formatter(result);
}
calculateAndReport(5, 6, (value) => {
  console.log(`4. Callback result (5 * 6) = ${value}`);
});

// 5. Asynchronous arrow function using setTimeout
const runAsyncDemo = () => {
  console.log('5. Scheduling asynchronous task...');
  setTimeout(() => {
    console.log('7. Async arrow callback completed after 300ms.');
  }, 300);
};
runAsyncDemo();
console.log('6. Continues synchronously while async timer waits.');

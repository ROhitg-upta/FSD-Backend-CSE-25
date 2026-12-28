// Day 04 — Event Loop: Sequence of Executing Functions

const f1 = () => {
  console.log('4. f1 (setTimeout 200ms — macrotask timer 1)');
};

const f2 = (label = 'f2') => {
  console.log(label);
};

const f3 = () => {
  console.log('2. f3 (main synchronous function)');

  setTimeout(f1, 200);
  setTimeout(() => f2('5. f2 (setTimeout 400ms — macrotask timer 2)'), 400);

  Promise.resolve('3. Promise resolved (microtask — runs before timers)').then((result) => {
    console.log(result);
  });
};

f2('1. f2 (synchronous call)');
f3();

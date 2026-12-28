// Day 05 — EventEmitter Lab Practice (fixed missing import & variable name for ES Modules)

import { EventEmitter } from 'node:events';

class MyEmitter extends EventEmitter {}

const myEmitter = new MyEmitter();

myEmitter.on('greet', (name) => {
  console.log(`Hello ${name}! Welcome to Node.js EventEmitter.`);
});

myEmitter.once('exit', () => {
  console.log('Exiting MyEmitter (triggered only once).');
});

myEmitter.emit('greet', 'Rohit');
myEmitter.emit('greet', 'CSE-25');
myEmitter.emit('exit');
// Second emit is ignored because .once() removes the listener after first trigger
myEmitter.emit('exit');

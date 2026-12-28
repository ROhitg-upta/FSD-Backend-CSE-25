import { EventEmitter } from 'node:events';
import { pathToFileURL } from 'node:url';

// Part 1: Create a custom EventEmitter that triggers "greet" or "exit"
class CustomEmitter extends EventEmitter {}

export function runCustomEmitterDemo() {
  console.log('=== Part 1: Custom EventEmitter (greet & exit) ===');
  const emitter = new CustomEmitter();

  emitter.on('greet', (name) => {
    console.log(`Hello, ${name}! Welcome to FSD Workshop-I.`);
  });

  emitter.once('exit', () => {
    console.log('Exiting custom EventEmitter. Goodbye!');
  });

  emitter.emit('greet', 'Rohit Kumar Gupta');
  emitter.emit('greet', 'CSE-25');
  emitter.emit('exit');
  // Calling exit again will not fire because it used .once()
  emitter.emit('exit');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  runCustomEmitterDemo();
}

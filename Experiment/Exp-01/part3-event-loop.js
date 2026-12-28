import { pathToFileURL } from 'node:url';

// Part 3: Visualize the Node.js Event Loop using setTimeout, setImmediate, and process.nextTick
export function runEventLoopDemo() {
  return new Promise((resolve) => {
    console.log('\n=== Part 3: Node.js Event Loop Visualization ===');
    let order = 1;
    const log = (label) => console.log(`${order++}. ${label}`);

    log('Synchronous Start');

    process.nextTick(() => {
      log('process.nextTick()  [nextTick queue — microtask phase]');
    });

    Promise.resolve().then(() => {
      log('Promise.then()      [Promise microtask queue]');
    });

    setTimeout(() => {
      log('setTimeout(0ms)     [Timers phase]');
    }, 0);

    setImmediate(() => {
      log('setImmediate()      [Check phase]');

      setImmediate(() => {
        log('setImmediate()      [Nested inside setImmediate — Check phase]');
      });

      setTimeout(() => {
        log('setTimeout(0ms)     [Nested inside setImmediate — Timers phase]');
        resolve();
      }, 0);

      process.nextTick(() => {
        log('process.nextTick()  [Nested inside setImmediate — runs before next phase]');
      });
    });

    log('Synchronous End');
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  runEventLoopDemo();
}

# Experiment 01 — EventEmitter, DOM-like Events & Event Loop

**Course:** FSD Workshop-I (`25VA351`) — B.Tech Semester III (CSE-25)

## Objective
1. Create a custom `EventEmitter` that triggers `"greet"` and `"exit"`.
2. Simulate DOM-like event handling (`addEventListener`, `dispatchEvent`, `removeEventListener`) in Node.js using `events`.
3. Visualize the Node.js event loop execution order using `setTimeout`, `setImmediate`, and `process.nextTick`.

## Folder Structure
```text
Exp-01/
├── index.js                  # Runs all 3 parts sequentially
├── package.json
├── part1-custom-emitter.js   # Custom EventEmitter ("greet" & "exit")
├── part2-dom-events.js       # DOM-like UIElement event simulation
├── part3-event-loop.js       # Event loop visualization
└── README.md
```

## Run Commands
```bash
npm start          # Run all 3 parts
npm run part1      # Run Part 1 only
npm run part2      # Run Part 2 only
npm run part3      # Run Part 3 only
```

## Event Loop Execution Order (Part 3)
1. **Synchronous code** executes first (`Start`, `End`).
2. **Microtasks** (`process.nextTick()` and `Promise.then()`) flush before the next event loop phase. *(In CommonJS `nextTick` always runs before `Promise.then()`; in ES Modules top-level evaluation runs inside a Promise job so `Promise.then()` may execute first in Node.js 20+/24.)*
3. **`setTimeout(0)`** (Timers phase) and **`setImmediate()`** (Check phase) execute in their respective event loop phases.
4. Nested `process.nextTick()` inside a callback runs before Node moves to the next phase; the relative order of `setTimeout(0)` vs `setImmediate()` depends on event loop timer/check phase timing.

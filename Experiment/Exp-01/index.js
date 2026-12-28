import { runCustomEmitterDemo } from './part1-custom-emitter.js';
import { runDomEventsDemo } from './part2-dom-events.js';
import { runEventLoopDemo } from './part3-event-loop.js';

runCustomEmitterDemo();
runDomEventsDemo();
await runEventLoopDemo();

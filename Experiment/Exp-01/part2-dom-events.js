import { EventEmitter } from 'node:events';
import { pathToFileURL } from 'node:url';

// Part 2: Simulate DOM-like event handling in Node.js using events
class UIElement extends EventEmitter {
  constructor(tag, id) {
    super();
    this.tag = tag;
    this.id = id;
  }

  addEventListener(eventName, handler) {
    this.on(eventName, handler);
  }

  removeEventListener(eventName, handler) {
    this.off(eventName, handler);
  }

  dispatchEvent(eventName, detail = {}) {
    const event = {
      type: eventName,
      target: { tag: this.tag, id: this.id },
      detail,
      timestamp: new Date().toISOString()
    };
    this.emit(eventName, event);
  }
}

export function runDomEventsDemo() {
  console.log('\n=== Part 2: DOM-like Event Handling in Node.js ===');
  const submitBtn = new UIElement('button', 'submit-btn');

  const onHover = (e) => {
    console.log(`[${e.type}] on <${e.target.tag} id="${e.target.id}">`);
  };

  const onClick = (e) => {
    console.log(
      `[${e.type}] on <${e.target.tag} id="${e.target.id}"> -> action: "${e.detail.action}"`
    );
  };

  submitBtn.addEventListener('mouseover', onHover);
  submitBtn.addEventListener('click', onClick);

  submitBtn.dispatchEvent('mouseover');
  submitBtn.dispatchEvent('click', { action: 'submit-form' });

  submitBtn.removeEventListener('mouseover', onHover);
  console.log('Removed mouseover listener; triggering mouseover again (no output expected).');
  submitBtn.dispatchEvent('mouseover');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  runDomEventsDemo();
}

import test from 'node:test';
import assert from 'node:assert/strict';
import { watchMobileScrollControls } from '../src/lib/mobileScrollControls.js';

function fixture(mobile = true) {
  const win = new EventTarget();
  const mq = Object.assign(new EventTarget(), { matches: mobile });
  const classes = new Set();
  const frames = new Map();
  let nextFrame = 1;
  let observer;
  const root = { classList: {
    contains: key => classes.has(key),
    toggle: (key, value) => value ? classes.add(key) : classes.delete(key),
  } };
  Object.assign(win, {
    scrollY: 0,
    matchMedia: () => mq,
    requestAnimationFrame(fn) { const id = nextFrame++; frames.set(id, fn); return id; },
    cancelAnimationFrame(id) { frames.delete(id); },
    MutationObserver: class {
      constructor(callback) { observer = this; this.callback = callback; }
      observe() {}
      disconnect() { this.disconnected = true; }
    },
  });
  const cleanup = watchMobileScrollControls(win, { documentElement: root });
  const flush = () => { const pending = [...frames.values()]; frames.clear(); pending.forEach(fn => fn()); };
  return {
    win, mq, cleanup, flush,
    hidden: () => classes.has('mobile-controls-hidden'),
    scroll(y) { win.scrollY = y; win.dispatchEvent(new Event('scroll')); flush(); },
    block(name, value) { root.classList.toggle(name, value); observer.callback(); },
    setMobile(value) { mq.matches = value; mq.dispatchEvent(new Event('change')); },
    disconnected: () => observer.disconnected,
  };
}

test('mobile scrolling hides on the way down and shows on the way up without reacting to jitter', () => {
  const f = fixture();
  f.scroll(12); f.scroll(18); f.scroll(22);
  assert.equal(f.hidden(), false);
  f.scroll(33);
  assert.equal(f.hidden(), true);
  f.scroll(29);
  assert.equal(f.hidden(), true);
  f.scroll(20);
  assert.equal(f.hidden(), false);
  f.scroll(70);
  assert.equal(f.hidden(), true);
  f.scroll(0);
  assert.equal(f.hidden(), false);
  f.cleanup();
  assert.equal(f.disconnected(), true);
});

test('desktop, chat scroll lock, keyboard and cleanup do not leave controls hidden', () => {
  const f = fixture(false);
  f.scroll(100);
  assert.equal(f.hidden(), false);
  f.setMobile(true);
  f.scroll(140);
  assert.equal(f.hidden(), true);
  f.block('chat-open', true);
  assert.equal(f.hidden(), false);
  f.scroll(0);
  f.block('chat-open', false);
  f.scroll(140); // body restores its old scroll position before the next frame
  f.flush();
  assert.equal(f.hidden(), false);
  f.scroll(170);
  assert.equal(f.hidden(), true);
  f.block('mobile-keyboard-open', true);
  assert.equal(f.hidden(), false);
  f.block('mobile-keyboard-open', false);
  f.flush();
  f.scroll(210);
  assert.equal(f.hidden(), true);
  f.setMobile(false);
  assert.equal(f.hidden(), false);
  f.scroll(250);
  assert.equal(f.hidden(), false);
  f.cleanup();
});

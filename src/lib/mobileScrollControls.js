// Keep the floating controls mounted and change their visibility only after a
// deliberate direction change, rather than reacting to every tiny scroll.
export function watchMobileScrollControls(win = window, doc = document) {
  const mobile = win.matchMedia('(max-width: 720px)');
  const root = doc.documentElement;
  const blocked = () => ['chat-open', 'nav-menu-open', 'mobile-keyboard-open']
    .some(name => root.classList.contains(name));
  let isBlocked = blocked();
  let hidden = false;
  let previousY = Math.max(0, win.scrollY);
  let direction = 0;
  let distance = 0;
  let frame = 0;
  let resumeFrame = 0;
  let suspended = false;

  const setHidden = value => {
    if (hidden === value) return;
    hidden = value;
    root.classList.toggle('mobile-controls-hidden', value);
  };
  const reset = () => {
    previousY = Math.max(0, win.scrollY);
    direction = distance = 0;
  };
  const update = () => {
    frame = 0;
    const y = Math.max(0, win.scrollY);
    const delta = y - previousY;
    previousY = y;
    if (isBlocked || suspended) return;
    if (y <= 16) { setHidden(false); direction = distance = 0; return; }
    if (Math.abs(delta) < 1) return;
    const nextDirection = Math.sign(delta);
    distance = nextDirection === direction ? distance + Math.abs(delta) : Math.abs(delta);
    direction = nextDirection;
    if (distance >= 12) { setHidden(direction > 0); distance = 0; }
  };
  const scroll = () => {
    if (!frame) frame = win.requestAnimationFrame(update);
  };
  const changes = () => {
    const next = blocked();
    if (next === isBlocked) return;
    isBlocked = next;
    win.cancelAnimationFrame(resumeFrame);
    reset();
    if (isBlocked) {
      suspended = true;
      setHidden(false);
    } else {
      // Body scroll-lock restores its previous position after the chat closes.
      // Do not mistake that restoration for a new downward swipe.
      suspended = true;
      resumeFrame = win.requestAnimationFrame(() => { reset(); suspended = false; });
    }
  };
  const observer = win.MutationObserver ? new win.MutationObserver(changes) : null;
  observer?.observe(root, { attributes: true, attributeFilter: ['class'] });

  const mediaChange = () => {
    win.removeEventListener('scroll', scroll);
    win.cancelAnimationFrame(frame);
    frame = 0;
    reset();
    setHidden(false);
    if (mobile.matches) win.addEventListener('scroll', scroll, { passive: true });
  };
  mobile.addEventListener('change', mediaChange);
  mediaChange();
  return () => {
    mobile.removeEventListener('change', mediaChange);
    win.removeEventListener('scroll', scroll);
    win.cancelAnimationFrame(frame);
    win.cancelAnimationFrame(resumeFrame);
    observer?.disconnect();
    setHidden(false);
  };
}

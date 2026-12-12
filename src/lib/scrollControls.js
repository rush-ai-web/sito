function marker(height = 1) {
  const node = document.createElement('span');
  node.setAttribute('aria-hidden', 'true');
  node.style.cssText = `position:absolute;top:0;left:0;width:1px;height:${height}px;visibility:hidden;pointer-events:none`;
  document.body.appendChild(node);
  return node;
}

// Only the first 220px affect the navbar. Motion's document scroll tracker
// measured scrollHeight/clientHeight on every frame, even far below the hero.
export function watchNavWidth(onWidth) {
  const range = 220;
  const probe = marker(range);
  let listening = false;
  let previous;
  const publish = y => {
    const width = 1160 - 420 * Math.min(1, Math.max(0, y / range));
    if (width !== previous) { previous = width; onWidth(width); }
  };
  const scroll = () => publish(window.scrollY);
  const listen = enabled => {
    if (enabled === listening) return;
    listening = enabled;
    if (enabled) window.addEventListener('scroll', scroll, { passive: true });
    else window.removeEventListener('scroll', scroll);
  };
  if (!window.IntersectionObserver) {
    scroll(); listen(true);
    return () => { listen(false); probe.remove(); };
  }
  const observer = new IntersectionObserver(([entry]) => {
    publish(-entry.boundingClientRect.top);
    listen(entry.isIntersecting);
  });
  observer.observe(probe);
  return () => { listen(false); observer.disconnect(); probe.remove(); };
}

// Measure article geometry on layout changes, then let the browser report
// threshold crossings, including instant jumps past the end of the article.
export function watchArticleBackToTop(article, onChange) {
  const probe = marker();
  let observer;
  let threshold = 0;
  let previous;
  const publish = visible => {
    if (visible !== previous) { previous = visible; onChange(visible); }
  };
  const update = () => publish(window.scrollY >= threshold);
  const measure = () => {
    const rect = article.getBoundingClientRect();
    const viewport = window.innerHeight;
    // Same reading interval as ReadingProgress, excluding cover and related posts.
    threshold = rect.top + window.scrollY + Math.max(0, rect.height - viewport) * 0.4;
    update();
    if (!window.IntersectionObserver) return;
    probe.style.top = `${threshold + viewport}px`;
    observer?.disconnect();
    observer = new IntersectionObserver(([entry]) => publish(entry.isIntersecting), {
      rootMargin: `${Math.ceil(document.documentElement.scrollHeight)}px 0px 0px`,
    });
    observer.observe(probe);
  };
  const resize = window.ResizeObserver ? new ResizeObserver(measure) : null;
  resize?.observe(article);
  resize?.observe(document.body);
  measure();
  window.addEventListener('resize', measure, { passive: true });
  if (!window.IntersectionObserver) window.addEventListener('scroll', update, { passive: true });
  return () => {
    observer?.disconnect(); resize?.disconnect(); probe.remove();
    window.removeEventListener('resize', measure);
    window.removeEventListener('scroll', update);
  };
}

// The browser reports threshold crossings; there is no scroll handler and no
// synchronous page measurement. Extend the observed area upwards by the page
// height so an instant jump past the target still reports it as reached.
export function watchBackToTop(onChange) {
  const section = document.getElementById('ristorazione');
  if (!window.IntersectionObserver || !window.ResizeObserver) {
    let threshold;
    const update = () => onChange(window.scrollY >= threshold);
    const measure = () => {
      threshold = section
        ? section.getBoundingClientRect().top + window.scrollY - window.innerHeight
        : (document.documentElement.scrollHeight - window.innerHeight) / 2;
      update();
    };
    measure();
    window.addEventListener('resize', measure, { passive: true });
    window.addEventListener('scroll', update, { passive: true });
    return () => {
      window.removeEventListener('resize', measure);
      window.removeEventListener('scroll', update);
    };
  }
  const probe = section || marker();
  let observer;
  let pageHeight = 0;
  let viewportHeight = window.innerHeight;
  let previous = false;
  const configure = () => {
    if (!pageHeight) return;
    if (!section) probe.style.top = `${(pageHeight + viewportHeight) / 2}px`;
    observer?.disconnect();
    observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting !== previous) {
        previous = entry.isIntersecting;
        onChange(previous);
      }
    }, { rootMargin: `${Math.ceil(pageHeight)}px 0px 0px` });
    observer.observe(probe);
  };
  const resize = new ResizeObserver(([entry]) => {
    const height = entry.borderBoxSize?.[0]?.blockSize ?? entry.contentRect.height;
    if (height === pageHeight) return;
    pageHeight = height;
    configure();
  });
  resize.observe(document.body);
  const onResize = () => {
    const height = window.innerHeight;
    if (height === viewportHeight) return;
    viewportHeight = height;
    configure();
  };
  window.addEventListener('resize', onResize, { passive: true });
  return () => {
    resize.disconnect(); observer?.disconnect();
    window.removeEventListener('resize', onResize);
    if (!section) probe.remove();
  };
}

// Scroll-spy per il menu: segnala la sezione la cui parte alta attraversa
// una fascia vicina alla cima dello schermo, così la voce di menu
// corrispondente può evidenziarsi mentre si scorre.
export function watchActiveSection(ids, onChange) {
  const sections = ids
    .map(id => document.getElementById(id))
    .filter(Boolean);
  if (!sections.length || !window.IntersectionObserver) return () => {};

  let current = null;
  const publish = id => {
    if (id === current) return;
    current = id;
    onChange(id);
  };

  const observer = new IntersectionObserver((entries) => {
    const visible = entries.filter(e => e.isIntersecting);
    if (!visible.length) return;
    // Più in alto nello schermo vince: è la sezione che stiamo attraversando.
    visible.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
    publish(visible[0].target.id);
  }, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });

  sections.forEach(section => observer.observe(section));
  return () => observer.disconnect();
}

// Segnala quale di una lista di elementi è più vicino al centro verticale
// dello schermo in questo momento: usato per accendere la card su cui lo
// scroll si trova davvero, invece di stimarlo da una frazione di scroll
// che assume (a torto) card tutte della stessa altezza.
export function watchCenteredElement(elements, onChange) {
  const nodes = elements.filter(Boolean);
  if (!nodes.length || !window.IntersectionObserver) return () => {};

  let current = -1;
  const publish = index => {
    if (index === current) return;
    current = index;
    onChange(index);
  };

  const observer = new IntersectionObserver((entries) => {
    const visible = entries.filter(e => e.isIntersecting);
    if (!visible.length) return;
    const mid = window.innerHeight / 2;
    const distance = rect => Math.abs(rect.top + rect.height / 2 - mid);
    visible.sort((a, b) => distance(a.boundingClientRect) - distance(b.boundingClientRect));
    publish(nodes.indexOf(visible[0].target));
  }, { rootMargin: '-50% 0px -50% 0px', threshold: 0 });

  nodes.forEach(node => observer.observe(node));
  return () => observer.disconnect();
}

// Cache section geometry when the browser supplies it, not on every scroll.
// The Method timeline keeps exactly its start-center/end-center progression.
export function watchSectionProgress(node, onProgress) {
  if (!window.IntersectionObserver) {
    // Older browsers still show the complete timeline, without a scroll loop.
    onProgress(1);
    return () => {};
  }
  let top = 0, height = 1, viewportHeight = 1, listening = false;
  const publish = y => onProgress(Math.min(1, Math.max(0, (y + viewportHeight / 2 - top) / height)));
  const scroll = () => publish(window.scrollY);
  const listen = enabled => {
    if (enabled === listening) return;
    listening = enabled;
    if (enabled) window.addEventListener('scroll', scroll, { passive: true });
    else window.removeEventListener('scroll', scroll);
  };
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) {
      // Offscreen progress is an endpoint. IO already supplies everything
      // needed; reading scrollY here can flush unrelated animation styles.
      onProgress(entry.boundingClientRect.top > 0 ? 0 : 1);
      listen(false);
      return;
    }
    const y = window.scrollY;
    top = entry.boundingClientRect.top + y;
    height = Math.max(1, entry.boundingClientRect.height);
    viewportHeight = entry.rootBounds?.height || window.innerHeight;
    publish(y);
    listen(!document.hidden);
  });
  const refresh = () => { observer.unobserve(node); observer.observe(node); };
  const resize = window.ResizeObserver ? new ResizeObserver(refresh) : null;
  resize?.observe(document.body);
  const visibility = () => {
    if (document.hidden) listen(false);
    else refresh();
  };
  observer.observe(node);
  window.addEventListener('resize', refresh, { passive: true });
  document.addEventListener('visibilitychange', visibility);
  return () => {
    listen(false); observer.disconnect(); resize?.disconnect();
    window.removeEventListener('resize', refresh);
    document.removeEventListener('visibilitychange', visibility);
  };
}

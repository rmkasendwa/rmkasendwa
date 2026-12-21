'use client';

import { useEffect } from 'react';

const selector =
  '.hero-copy > *, .hero-portrait-group, .hero-credibility > *, .hero-companies, .reference-section .section-heading, .about-copy, .about-highlight, .code-card, .bento-extra, .skills-grid > *, .experience-consulting, .experience-entry, .education-card, .reference-project, .more-projects > *, .portfolio-spotlight > article, .portfolio-engagements > article, .milestone-card, .contact-heading, .contact-panel, .contact-globe, .github-activity-panel';

function choreography(element: Element): { frames: Keyframe[]; duration: number; delay: number } {
  const fade = (translate: string, scale = '1'): Keyframe[] => [
    { opacity: 0, translate, scale },
    { opacity: 1, translate: 'none', scale: 'none' },
  ];

  const mobile = window.innerWidth < 700;

  if (element.matches('.hero-credibility > *')) {
    const index = Array.from(element.parentElement!.children).indexOf(element);

    return { frames: fade('0 18px', '.97'), duration: 1500, delay: index * 180 };
  }

  if (element.matches('.hero-portrait-group, .contact-globe'))
    return { frames: fade('0 12px', '.96'), duration: 1700, delay: 100 };

  if (element.matches('.reference-project, .portfolio-spotlight > article'))
    return { frames: fade('0 28px', '.985'), duration: 1550, delay: 0 };

  if (element.matches('.milestone-card')) {
    const row = element.closest('article');
    const index =
      row?.parentElement && row ? Array.from(row.parentElement.children).indexOf(row) : 0;

    return {
      frames: fade(mobile ? '0 20px' : index % 2 ? '18px 0' : '-18px 0'),
      duration: 1400,
      delay: 0,
    };
  }

  if (element.matches('.section-heading, .contact-heading'))
    return { frames: fade('0 12px'), duration: 1150, delay: 0 };

  if (element.matches('.experience-entry, .education-card'))
    return { frames: fade('0 24px'), duration: 1450, delay: 0 };

  if (element.matches('.hero-companies, .github-activity-panel'))
    return { frames: fade('0 8px'), duration: 1600, delay: 0 };

  return { frames: fade('0 20px'), duration: 1350, delay: 0 };
}

export function useScrollReveal() {
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (!('IntersectionObserver' in window) || !Element.prototype.animate || preference.matches)
      return;

    const registered = new WeakSet<Element>();
    const pending = new Set<Element>();
    const animations = new Map<Element, Animation>();

    const show = (element: Element) => {
      pending.delete(element);
      element.removeAttribute('data-reveal-pending');
      observer.unobserve(element);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        let index = 0;

        for (const entry of entries) {
          if (!entry.isIntersecting || !pending.has(entry.target)) continue;

          const element = entry.target;

          if (!preference.matches && !element.contains(document.activeElement)) {
            const motion = choreography(element);
            const animation = element.animate(motion.frames, {
              duration: motion.duration,
              delay: motion.delay || Math.min(index++, 2) * 100,
              easing: 'cubic-bezier(.25,.46,.3,1)',
              fill: 'backwards',
            });

            animations.set(element, animation);
            animation.onfinish = animation.oncancel = () => animations.delete(element);
          }

          show(element);
        }
      },
      { threshold: 0, rootMargin: '0px 0px -4% 0px' },
    );

    const register = (root: ParentNode) => {
      const candidates = Array.from(root.querySelectorAll(selector));
      if (root instanceof Element && root.matches(selector)) candidates.unshift(root);

      for (const element of candidates) {
        if (registered.has(element) || element.parentElement?.closest(selector)) continue;

        registered.add(element);
        if (preference.matches) continue;

        const rect = element.getBoundingClientRect();

        // Never hide content that is already visible or has been scrolled past.
        if (rect.top < window.innerHeight) {
          if (element.closest('#home, .hero-credibility, .hero-companies') && rect.bottom > 0) {
            const motion = choreography(element);
            const animation = element.animate(motion.frames, {
              duration: motion.duration,
              delay: motion.delay,
              easing: 'cubic-bezier(.25,.46,.3,1)',
              fill: 'backwards',
            });

            animations.set(element, animation);
            animation.onfinish = animation.oncancel = () => animations.delete(element);
          }

          continue;
        }

        pending.add(element);
        element.setAttribute('data-reveal-pending', '');
        observer.observe(element);
      }
    };

    register(document);

    const mutations = new MutationObserver((records) => {
      for (const record of records)
        for (const node of record.addedNodes) {
          if (node instanceof Element) register(node);
        }

      for (const element of pending) if (!element.isConnected) show(element);
    });
    const main = document.querySelector('main');
    if (main) mutations.observe(main, { childList: true, subtree: true });

    const finishAll = () => {
      for (const element of pending) show(element);

      for (const animation of animations.values()) animation.cancel();

      animations.clear();
    };

    const onFocus = (event: FocusEvent) => {
      if (!(event.target instanceof Element)) return;

      for (const element of pending) if (element.contains(event.target)) show(element);

      for (const [element, animation] of animations)
        if (element.contains(event.target)) animation.cancel();
    };

    const onPreference = () => {
      if (preference.matches) finishAll();
    };

    preference.addEventListener('change', onPreference);
    document.addEventListener('focusin', onFocus);
    window.addEventListener('beforeprint', finishAll);

    return () => {
      mutations.disconnect();
      finishAll();
      observer.disconnect();
      preference.removeEventListener('change', onPreference);
      document.removeEventListener('focusin', onFocus);
      window.removeEventListener('beforeprint', finishAll);
    };
  }, []);
}

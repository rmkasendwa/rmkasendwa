'use client';
import { useEffect } from 'react';

const selector = '.hero-copy > *, .hero-portrait-group, .hero-credibility > *, .reference-section .section-heading, .about-copy, .about-highlight, .code-card, .bento-extra, .skills-grid > *, .experience-consulting, .experience-entry, .education-card, .reference-project, .more-projects > *, .portfolio-spotlight > article, .portfolio-engagements > article, .milestone-card, .contact-heading, .contact-panel, .contact-globe, .github-activity-panel';

export function useScrollReveal() {
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!('IntersectionObserver' in window) || !Element.prototype.animate || preference.matches) return;
    const registered = new WeakSet<Element>();
    const pending = new Set<Element>();
    const animations = new Map<Element, Animation>();
    const show = (element: Element) => {
      pending.delete(element);
      element.removeAttribute('data-reveal-pending');
      observer.unobserve(element);
    };
    const observer = new IntersectionObserver(entries => {
      let index = 0;
      for (const entry of entries) {
        if (!entry.isIntersecting || !pending.has(entry.target)) continue;
        const element = entry.target;
        if (!preference.matches && !element.contains(document.activeElement)) {
          const animation = element.animate(
            [{ opacity: 0, translate: '0 24px' }, { opacity: 1, translate: 'none' }],
            { duration: 1350, delay: Math.min(index++, 2) * 100, easing: 'cubic-bezier(.25,.46,.3,1)', fill: 'backwards' }
          );
          animations.set(element, animation);
          animation.onfinish = animation.oncancel = () => animations.delete(element);
        }
        show(element);
      }
    }, { threshold: 0, rootMargin: '0px 0px -4% 0px' });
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
          if (element.closest('#home') && rect.bottom > 0) {
            const animation = element.animate([{ opacity: .15, translate: '0 16px' }, { opacity: 1, translate: 'none' }], { duration: 1100, easing: 'ease-out' });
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
    const mutations = new MutationObserver(records => {
      for (const record of records) for (const node of record.addedNodes) {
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
      for (const [element, animation] of animations) if (element.contains(event.target)) animation.cancel();
    };
    const onPreference = () => { if (preference.matches) finishAll(); };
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

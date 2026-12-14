'use client';
import { useEffect } from 'react';

export function useScrollReveal() {
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!('IntersectionObserver' in window) || preference.matches) return;
    const selector = '.hero-copy > *, .hero-portrait-group, .hero-credibility > *, .reference-section .section-heading, .about-copy, .about-highlight, .code-card, .bento-extra, .skills-grid > *, .experience-consulting, .experience-entry, .education-card, .reference-project, .more-projects > *, .portfolio-spotlight > article, .portfolio-engagements > article, .milestone-card, .contact-heading, .contact-panel, .contact-globe, .github-activity-panel';
    const seen = new WeakSet<Element>();
    const animations = new Set<Animation>();
    const observer = new IntersectionObserver(entries => {
      let index = 0;
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        if (seen.has(entry.target)) continue;
        seen.add(entry.target);
        if (preference.matches || (document.activeElement !== document.body && entry.target.contains(document.activeElement))) continue;
        const animation = entry.target.animate(
          [{ opacity: 0, translate: '0 32px' }, { opacity: 1, translate: '0 0' }],
          { duration: 1400, delay: Math.min(index++, 3) * 150, easing: 'cubic-bezier(.37,0,.25,1)', fill: 'backwards' }
        );
        animations.add(animation);
        animation.onfinish = animation.oncancel = () => animations.delete(animation);
      }
    }, { threshold: 0, rootMargin: '0px 0px -12% 0px' });
    const registered = new WeakSet<Element>();
    const register = () => {
      document.querySelectorAll(selector).forEach(element => {
        if (registered.has(element)) return;
        registered.add(element);
        observer.observe(element);
      });
    };
    register();
    const mutations = new MutationObserver(register);
    mutations.observe(document.body, { childList: true, subtree: true });
    const cancel = () => { animations.forEach(animation => animation.cancel()); };
    const onFocus = () => cancel();
    preference.addEventListener('change', cancel);
    document.addEventListener('focusin', onFocus);
    return () => {
      observer.disconnect();
      mutations.disconnect();
      cancel();
      preference.removeEventListener('change', cancel);
      document.removeEventListener('focusin', onFocus);
    };
  }, []);
}

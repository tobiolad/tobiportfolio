import { useEffect, useState } from 'react';

export function useCommandPalette() {
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const handler = (e: KeyboardEvent) => {
            if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault();
                setOpen((v) => !v);
            } else if (e.key === 'Escape') {
                setOpen(false);
            }
        };
        window.addEventListener('keydown', handler);
        return () => window.removeEventListener('keydown', handler);
    }, []);

    return { open, setOpen };
}

export function useScrollReveal() {
    useEffect(() => {
        const targets = document.querySelectorAll<HTMLElement>('[data-reveal]');
        const revealAll = () => targets.forEach((el) => el.classList.add('is-visible'));

        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReducedMotion || !('IntersectionObserver' in window)) {
            revealAll();
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
        );

        targets.forEach((el) => observer.observe(el));

        // Safety net: never leave content permanently hidden (e.g. a direct
        // hash-link jump past a section without an intersection check firing).
        const fallback = window.setTimeout(revealAll, 4000);

        return () => {
            observer.disconnect();
            window.clearTimeout(fallback);
        };
    }, []);
}

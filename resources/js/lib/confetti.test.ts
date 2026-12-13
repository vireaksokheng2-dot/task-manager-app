import { afterEach, describe, expect, it, vi } from 'vitest';
import { confetti } from '@/lib/confetti';

describe('confetti', () => {
    afterEach(() => {
        vi.unstubAllGlobals();
        document.body.innerHTML = '';
    });

    it('does nothing when the user prefers reduced motion', () => {
        vi.stubGlobal('matchMedia', () => ({ matches: true }));
        confetti({ x: 10, y: 10 });
        expect(document.body.children.length).toBe(0);
    });

    it('spawns an aria-hidden layer of pieces that cleans itself up', () => {
        vi.stubGlobal('matchMedia', () => ({ matches: false }));
        const animations: { onfinish: (() => void) | null }[] = [];
        (Element.prototype as unknown as { animate: unknown }).animate = function () {
            const a = { onfinish: null as (() => void) | null };
            animations.push(a);
            return a;
        };
        confetti({ x: 10, y: 10 }, 5);
        const layer = document.body.firstElementChild as HTMLElement;
        expect(layer.getAttribute('aria-hidden')).toBe('true');
        expect(layer.children.length).toBe(5);

        animations.forEach((a) => a.onfinish?.());
        expect(document.body.children.length).toBe(0);
    });
});

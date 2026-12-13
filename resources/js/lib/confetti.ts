/**
 * A short confetti burst for completing a task. Pure DOM + Web Animations, no dependencies; skipped under
 * `prefers-reduced-motion`. Particles are decorative (aria-hidden) and remove themselves when finished.
 */
const FESTIVE = ['#f59e0b', '#10b981', '#ec4899', '#38bdf8', '#a78bfa', '#f43f5e'];

export function prefersReducedMotion(): boolean {
    return typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function confetti(origin?: { x: number; y: number }, count = 26): void {
    if (typeof document === 'undefined' || prefersReducedMotion()) return;
    if (typeof Element.prototype.animate !== 'function') return;

    const x = origin?.x ?? window.innerWidth / 2;
    const y = origin?.y ?? window.innerHeight / 3;
    const accent = getComputedStyle(document.documentElement).getPropertyValue('--color-accent-500').trim();
    const colors = accent ? [accent, accent, ...FESTIVE] : FESTIVE;

    const layer = document.createElement('div');
    layer.setAttribute('aria-hidden', 'true');
    layer.style.cssText = 'position:fixed;inset:0;pointer-events:none;overflow:hidden;z-index:70';
    document.body.append(layer);

    let remaining = count;
    for (let i = 0; i < count; i++) {
        const piece = document.createElement('span');
        const size = 6 + Math.random() * 6;
        piece.style.cssText = `position:absolute;left:${x}px;top:${y}px;width:${size}px;height:${size * (Math.random() > 0.5 ? 1 : 0.45)}px;background:${colors[i % colors.length]};border-radius:${Math.random() > 0.6 ? '50%' : '2px'}`;
        layer.append(piece);

        const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.2;
        const speed = 90 + Math.random() * 150;
        const dx = Math.cos(angle) * speed;
        const dy = Math.sin(angle) * speed;
        const spin = (Math.random() - 0.5) * 720;
        const anim = piece.animate(
            [
                { transform: 'translate(0,0) rotate(0deg)', opacity: 1 },
                { transform: `translate(${dx}px, ${dy}px) rotate(${spin / 2}deg)`, opacity: 1, offset: 0.45 },
                { transform: `translate(${dx * 1.25}px, ${dy + 220}px) rotate(${spin}deg)`, opacity: 0 },
            ],
            { duration: 900 + Math.random() * 500, easing: 'cubic-bezier(0.2, 0.7, 0.3, 1)' },
        );
        anim.onfinish = () => {
            if (--remaining === 0) layer.remove();
        };
    }
}

/** Bursts from a task's checkbox when it is on screen, else from the upper middle of the window. */
export function confettiFromTask(id: number): void {
    const box = document.querySelector<HTMLElement>(`[data-task-id="${id}"] input[type="checkbox"]`);
    const r = box?.getBoundingClientRect();
    confetti(r ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : undefined);
}

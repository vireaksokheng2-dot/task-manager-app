import { reactive, watch } from 'vue';

/**
 * Personalisation that lives in the browser (localStorage), applied to <html> as data attributes.
 * `app.css` turns the attributes into colours, spacing and corner radii, so every component follows
 * without knowing about them. The inline script in `app.blade.php` applies the same attributes before
 * first paint, so keep the key and attribute names in sync with it.
 */
export const ACCENTS = [
    { value: 'indigo', label: 'Indigo', swatch: '#3249d8' },
    { value: 'violet', label: 'Violet', swatch: '#7c3aed' },
    { value: 'rose', label: 'Rose', swatch: '#e11d48' },
    { value: 'emerald', label: 'Emerald', swatch: '#047857' },
    { value: 'sky', label: 'Ocean', swatch: '#0369a1' },
    { value: 'sunset', label: 'Sunset', swatch: '#c2410c' },
    { value: 'graphite', label: 'Graphite', swatch: '#3b4150' },
] as const;

export type Accent = (typeof ACCENTS)[number]['value'];
export type Density = 'comfortable' | 'compact';
export type Radius = 'sharp' | 'soft' | 'round';
export type DefaultView = 'last' | 'agenda' | 'board' | 'list';
export type ListSort = 'due' | 'priority' | 'title' | 'newest';

export interface Preferences {
    accent: Accent;
    density: Density;
    radius: Radius;
    glow: boolean;
    defaultView: DefaultView;
    listSort: ListSort;
    showNextUp: boolean;
    showSummary: boolean;
    celebrate: boolean;
}

export const DEFAULT_PREFERENCES: Readonly<Preferences> = {
    accent: 'indigo',
    density: 'comfortable',
    radius: 'soft',
    glow: true,
    defaultView: 'last',
    listSort: 'due',
    showNextUp: true,
    showSummary: true,
    celebrate: true,
};

export const PREFS_KEY = 'taskly.prefs';

const ALLOWED: { [K in keyof Preferences]: readonly Preferences[K][] | 'boolean' } = {
    accent: ACCENTS.map((a) => a.value),
    density: ['comfortable', 'compact'],
    radius: ['sharp', 'soft', 'round'],
    glow: 'boolean',
    defaultView: ['last', 'agenda', 'board', 'list'],
    listSort: ['due', 'priority', 'title', 'newest'],
    showNextUp: 'boolean',
    showSummary: 'boolean',
    celebrate: 'boolean',
};

/** Reads stored preferences, ignoring anything unknown or malformed so a bad value can never break the UI. */
export function loadPreferences(): Preferences {
    const result: Preferences = { ...DEFAULT_PREFERENCES };
    try {
        const raw = JSON.parse(localStorage.getItem(PREFS_KEY) ?? '{}') as Record<string, unknown>;
        if (raw && typeof raw === 'object') {
            for (const key of Object.keys(ALLOWED) as (keyof Preferences)[]) {
                const rule = ALLOWED[key];
                const value = raw[key];
                const ok =
                    rule === 'boolean' ? typeof value === 'boolean' : (rule as readonly unknown[]).includes(value);
                if (ok) (result as unknown as Record<string, unknown>)[key] = value;
            }
        }
    } catch {
        /* storage unavailable or corrupt JSON: fall back to defaults */
    }
    return result;
}

export function applyPreferences(p: Preferences): void {
    const el = document.documentElement;
    el.dataset.accent = p.accent;
    el.dataset.density = p.density;
    el.dataset.radius = p.radius;
    el.dataset.glow = p.glow ? 'on' : 'off';
}

export const prefs = reactive<Preferences>(loadPreferences());

export function resetPreferences(): void {
    Object.assign(prefs, DEFAULT_PREFERENCES);
}

/** Applies the stored preferences and keeps <html> and storage in sync with later changes. Call once at boot. */
export function initPreferences(): void {
    Object.assign(prefs, loadPreferences());
    applyPreferences(prefs);
    watch(
        prefs,
        (p) => {
            applyPreferences(p);
            try {
                localStorage.setItem(PREFS_KEY, JSON.stringify(p));
            } catch {
                /* storage unavailable: the choice still applies for this session */
            }
        },
        { deep: true, flush: 'sync' },
    );
}

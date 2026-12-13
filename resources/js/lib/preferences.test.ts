import { beforeEach, describe, expect, it } from 'vitest';
import {
    applyPreferences,
    DEFAULT_PREFERENCES,
    initPreferences,
    loadPreferences,
    PREFS_KEY,
    prefs,
    resetPreferences,
} from '@/lib/preferences';

describe('preferences', () => {
    beforeEach(() => {
        localStorage.clear();
        document.documentElement.removeAttribute('data-accent');
        document.documentElement.removeAttribute('data-density');
        document.documentElement.removeAttribute('data-radius');
        document.documentElement.removeAttribute('data-glow');
        Object.assign(prefs, DEFAULT_PREFERENCES);
    });

    it('defaults when nothing is stored', () => {
        expect(loadPreferences()).toEqual(DEFAULT_PREFERENCES);
    });

    it('keeps valid stored values and ignores unknown or malformed ones', () => {
        localStorage.setItem(
            PREFS_KEY,
            JSON.stringify({
                accent: 'rose',
                density: 'huge',
                radius: 'round',
                glow: 'yes',
                listSort: 'title',
                extra: 1,
            }),
        );
        expect(loadPreferences()).toEqual({
            ...DEFAULT_PREFERENCES,
            accent: 'rose',
            radius: 'round',
            listSort: 'title',
        });
    });

    it('survives corrupt JSON', () => {
        localStorage.setItem(PREFS_KEY, '{not json');
        expect(loadPreferences()).toEqual(DEFAULT_PREFERENCES);
    });

    it('applies data attributes to <html>', () => {
        applyPreferences({
            ...DEFAULT_PREFERENCES,
            accent: 'emerald',
            density: 'compact',
            radius: 'sharp',
            glow: false,
        });
        const d = document.documentElement.dataset;
        expect([d.accent, d.density, d.radius, d.glow]).toEqual(['emerald', 'compact', 'sharp', 'off']);
    });

    it('persists and applies changes made after init, and can reset', () => {
        initPreferences();
        expect(document.documentElement.dataset.accent).toBe('indigo');

        prefs.accent = 'sunset';
        prefs.celebrate = false;
        expect(document.documentElement.dataset.accent).toBe('sunset');
        expect(JSON.parse(localStorage.getItem(PREFS_KEY)!)).toMatchObject({ accent: 'sunset', celebrate: false });

        resetPreferences();
        expect(document.documentElement.dataset.accent).toBe('indigo');
        expect(prefs.celebrate).toBe(true);
    });
});

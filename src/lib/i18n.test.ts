import { describe, expect, it } from 'vitest';
import {
  isLocale,
  localeFromPath,
  localePath,
  stripLocale,
  switchLocale,
} from './i18n';

describe('i18n paths', () => {
  it('recognises supported locales only', () => {
    expect(isLocale('es')).toBe(true);
    expect(isLocale('fr')).toBe(false);
    expect(isLocale(undefined)).toBe(false);
  });

  it('reads the locale from the first path segment, defaulting to en', () => {
    expect(localeFromPath('/es/roadmaps/react/')).toBe('es');
    expect(localeFromPath('/it')).toBe('it');
    expect(localeFromPath('/roadmaps/react/')).toBe('en');
    expect(localeFromPath('/')).toBe('en');
  });

  it('strips a locale prefix without touching other paths', () => {
    expect(stripLocale('/es/roadmaps/react/')).toBe('/roadmaps/react/');
    expect(stripLocale('/it')).toBe('/');
    expect(stripLocale('/it/')).toBe('/');
    expect(stripLocale('/roadmaps/')).toBe('/roadmaps/');
    expect(stripLocale('/espresso')).toBe('/espresso');
  });

  it('builds localised paths and leaves English unprefixed', () => {
    expect(localePath('en', '/roadmaps')).toBe('/roadmaps');
    expect(localePath('es', '/roadmaps')).toBe('/es/roadmaps');
    expect(localePath('it', '/')).toBe('/it/');
    expect(localePath('es', '/roadmaps/react#html')).toBe('/es/roadmaps/react#html');
  });

  it('switches the same page to another locale', () => {
    expect(switchLocale('/roadmaps/react/', 'it')).toBe('/it/roadmaps/react/');
    expect(switchLocale('/es/roadmaps/react/', 'en')).toBe('/roadmaps/react/');
    expect(switchLocale('/es/', 'it')).toBe('/it/');
    expect(switchLocale('/it/best-practices/testing/', 'es')).toBe('/es/best-practices/testing/');
  });
});

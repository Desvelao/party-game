import { describe, expect, it } from 'vitest';
import { POGO_VARIANTS } from '../server/config';
import { themeFor } from './theme';

describe('spring showdown themes', () => {
  it('gives every variant its own look', () => {
    const looks = POGO_VARIANTS.map((v) => themeFor(v.id).tileA);
    expect(new Set(looks).size).toBe(POGO_VARIANTS.length);
  });
  it('falls back to the default board', () => {
    expect(themeFor('nope')).toBe(themeFor('spring-painter'));
    expect(themeFor(undefined)).toBe(themeFor('spring-painter'));
  });
});

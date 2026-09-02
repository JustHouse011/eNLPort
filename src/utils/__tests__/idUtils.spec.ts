import { describe, it, expect } from 'vitest';
import { parseDOBFromSAID } from '../idUtils';

describe('parseDOBFromSAID', () => {
  it('parses a 13-digit South African ID correctly for 1990-01-15', () => {
    const id = '9001151234087';
    expect(parseDOBFromSAID(id)).toBe('1990-01-15');
  });

  it('parses a 2005-born ID correctly', () => {
    const id = '0506301234081';
    expect(parseDOBFromSAID(id)).toBe('2005-06-30');
  });

  it('returns empty string for invalid month/day', () => {
    const id = '9900321234087'; // month 00
    expect(parseDOBFromSAID(id)).toBe('');
  });

  it('returns empty string for too-short input', () => {
    expect(parseDOBFromSAID('12345')).toBe('');
  });
});

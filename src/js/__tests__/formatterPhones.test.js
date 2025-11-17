import { FormatterPhones } from "../FormatterPhones";

describe('FormatterPhones', () => {
    let formatter;

    beforeEach(() => {
        formatter = new FormatterPhones();
    });

    test('should format Russian number starting with 8', () => {
        expect(formatter.formatPhone('8 (927) 000-00-00')).toBe('+79270000000');
    });

    test('should format Russian number starting with +7', () => {
        expect(formatter.formatPhone('+7 960 000 00 00')).toBe('+79600000000');
    });

    test('should format international number', () => {
        expect(formatter.formatPhone('+86 000 000 0000')).toBe('+860000000000');
    });

    test('should format Russian number starting with 7', () => {
        expect(formatter.formatPhone('7 927 000 00 00')).toBe('+79270000000');
    });

    test('should handle number without formatting', () => {
        expect(formatter.formatPhone('89270000000')).toBe('+79270000000');
    });

    test('should return null for empty string', () => {
        expect(formatter.formatPhone('')).toBe(null);
    });

    test('should return null for non-string input', () => {
        expect(formatter.formatPhone(123)).toBe(null);
    });

    test('should return null for invalid characters only', () => {
        expect(formatter.formatPhone('abc')).toBe(null);
    });
});
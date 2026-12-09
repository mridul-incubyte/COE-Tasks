import { describe, expect, test } from 'vitest';
import { add } from '../components/ClaudeTddStringKata.ts';

describe('String calculator add', () => {
    test('returns 0 for an empty string', () => {
        expect(add("")).toBe(0);
    });

    test('returns the number itself for a single number', () => {
        expect(add("1")).toBe(1);
    });

    test('returns the sum of two comma-separated numbers', () => {
        expect(add("1,2")).toBe(3);
    });

    test('returns the sum of an unknown amount of numbers', () => {
        expect(add("1,2,3,4,5,6,7,8,9,10")).toBe(55);
    });

    test('accepts newlines as well as commas between numbers', () => {
        expect(add("1\n2,3")).toBe(6);
    });

    test('supports a custom single-character delimiter on the first line', () => {
        expect(add("//;\n1;2")).toBe(3);
    });

    test('throws for a negative number, naming it', () => {
        expect(() => add("1,-2,3")).toThrow("negatives not allowed: -2");
    });

    test('throws for several negatives, naming all of them', () => {
        expect(() => add("-1,2,-3")).toThrow("negatives not allowed: -1, -3");
    });

    test('ignores numbers bigger than 1000', () => {
        expect(add("2,1001")).toBe(2);
    });

    test('keeps 1000 itself', () => {
        expect(add("2,1000")).toBe(1002);
    });

    test('supports a delimiter of any length in brackets', () => {
        expect(add("//[***]\n1***2***3")).toBe(6);
    });

    test('supports several single-character delimiters', () => {
        expect(add("//[*][%]\n1*2%3")).toBe(6);
    });

    test('supports several multi-character delimiters', () => {
        expect(add("//[**][%%%]\n1**2%%%3")).toBe(6);
    });

    test('handles delimiters where one is a prefix of another', () => {
        expect(add("//[%][%*]\n1%*2%3")).toBe(6);
    });
});

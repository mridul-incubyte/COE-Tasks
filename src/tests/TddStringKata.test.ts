import {expect, test} from 'vitest';
import {stringKata} from '../components/TddStringKata.ts';

test('When stringOfNumbers is empty, stringKata should return sum as 0',()=>{
    expect(stringKata("")).toBe(0);
});


test('When stringOfNumbers is null, StringKata should return sum as 0',()=>{
    expect(stringKata(null)).toBe(0);
});

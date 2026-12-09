import {expect, test} from 'vitest';
import {stringKata} from '../components/TddStringKata.ts';

// Z- Test case to cover the scenario when the input string is empty and the expected output is 0
test('When stringOfNumbers is empty, stringKata should return sum as 0',()=>{
    expect(stringKata("")).toBe(0);
});

// O- When a single number is provided as input, the function should return that number.
test('When stringOfNumbers is single number, StringKata should return sum as that number',()=>{
    expect(stringKata("1")).toBe(1);
});
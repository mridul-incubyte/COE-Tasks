import {expect, test } from 'vitest';
import { calculate } from '../calculator-kata.ts';

type numbers= ""|"1,2"|"1,2,3"|"3,4";
var input:numbers;


test('calculate should return 0', () => {
const result = calculate(input);
expect(result).toBe( "0");});


test('calculate should return 3', () => {
    input="1,2";
const result = calculate(input);
expect(result).toBe( "3");});

test('calculate should return 6', () => {
    input="1,2,3";
const result = calculate(input);
expect(result).toBe( "6");});

test('calculate should return 7', () => {
    input="3,4";
const result = calculate(input);
expect(result).toBe( "7");})



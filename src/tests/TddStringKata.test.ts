import {expect, test} from 'vitest';
import {stringKata, addNumbers} from '../components/TddStringKata.ts';

test('When stringOfNumbers is empty, stringKata should return sum as 0',()=>{
    expect(stringKata("")).toBe(0);
});


test('When stringOfNumbers is null, StringKata should return sum as 0',()=>{
    expect(stringKata(null)).toBe(0);
});

test('When stringOfNumbers is "1", StringKata should return sum as 1',()=>{
    expect(stringKata("1")).toBe(1);
});

test('When stringOfNumbers is "1,2", StringKata should return sum as 3',()=>{
expect(stringKata("1,2")).toBe(3);
});

test('When stringOfNumbers is "1,2,3,45,6,7,8", StringKata should return sum as 72',()=>{
expect(stringKata("1,2,3,45,6,7,8")).toBe(72);
});

test('When stringOfNumbers is "1\n2,3", StringKata should return sum as 6',()=>{
expect(stringKata("1\n2,3")).toBe(6);
});

test('When stringOfNumbers is "//;\n1;2", StringKata should return sum as 3',()=>{
expect(stringKata("//;\n1;2")).toBe(3);
});

test('When stringOfNumbers is "-1,-2,-3", StringKata should return error',()=>{
expect(() => stringKata("-1,-2,-3")).toThrow("negative numbers not allowed -1,-2,-3");
});

test('When stringOfNumbers is "1,-2,3", StringKata should return error',()=>{
expect(() => stringKata("1,-2,3")).toThrow("negative numbers not allowed -2");
});

test('When stringOfNumbers is "2,1000", StringKata should return sum as 2',()=>{
    expect(stringKata("2,1000")).toBe(1002);
});

test('When stringOfNumbers is "//[***]\n1***2***3”, StringKata should return sum as 6',()=>{
    expect(stringKata("//[***]\n1***2***3")).toBe(6);
});

test('When stringOfNumbers is "//[*][%]\n1*2%3", StringKata should return sum as 6',()=>{
    expect(stringKata("//[*][%]\n1*2%3")).toBe(6);
});

test('When stringOfNumbers is "//[***][#][@@@]\n1***2#3@@@4", StringKatashould return sum as 10',()=>
{
    expect(addNumbers("//[***][#][@@@]\n1***2#3@@@4")).toBe(10);
});

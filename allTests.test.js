import {capitalize, reverseString, calculator, caesarCipher, analyzeArray } from './functions.js';

test('capitalize string lowercase', () => {
    expect(capitalize('dinosaurio')).toBe('Dinosaurio');
});


test('reverse string', () => {
    expect(reverseString('hola')).toBe('aloh');
});

test('calculator add', () => {
    expect(calculator.add(1,2)).toBe(3);
});


test('calculator subtract', () => {
    expect(calculator.subtract(10,2)).toBe(8);
});

test('calculator divide', () => {
    expect(calculator.divide(10,5)).toBe(2);
});

test('calculator multiply', () => {
    expect(calculator.multiply(3,4)).toBe(12);
});


test('caesarCipher lowercase (1)', () => {
    expect(caesarCipher('abc', 3)).toBe('def');
});

test('caesarCipher lowercase (2)', () => {
    expect(caesarCipher('abc', 5)).toBe('fgh');
});

test('caesarCipher lowercase (3)', () => {
    expect(caesarCipher('xyz', 3)).toBe('abc');
});

test('caesarCipher upercase', () => {
    expect(caesarCipher('ABC', 3)).toBe('DEF');
});

test('caesarCipher mixedcase', () => {
    expect(caesarCipher('HeLLo', 3)).toBe('KhOOr');
});

test('caesarCipher punctuation', () => {
    expect(caesarCipher('Hello, World!', 3)).toBe('Khoor, Zruog!');
});

test('array analyser', () => {
    expect(analyzeArray([1,8,3,4,2,6])).toStrictEqual({average: 4, min: 1, max: 8, length: 6});
});
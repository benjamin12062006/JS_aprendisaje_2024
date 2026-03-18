import { suma } from './ejemplo-funciones.js';

describe('suma de dos numeros', () => {
    test('should return the sum of two numbers', () => {
        expect(suma(1, 2)).toBe(3);
    });
});
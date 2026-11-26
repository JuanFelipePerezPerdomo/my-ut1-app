import { describe, expect, it } from "vitest"
import { fibonacci } from "./fibboJuanFelipePerez"

describe('Funcion fibonacci', () => {
    it('fibonacci es capaz de llegar a 144 en su secuencia', () => {
        expect(fibonacci(12)).toBe(144)
    });
    it('fibonacci es capaz de llegar a 610 en su secuencia', () => {
        expect(fibonacci(15)).toBe(610)
    });
    it('fibonacci es capaz de llegar a 1597 en su secuencia', () => {
        expect(fibonacci(17)).toBe(1597)
    });
})
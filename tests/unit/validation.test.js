const {
    isValidTitle,
    isValidDescription
} = require('../../src/utils/validation');

describe('Validación de tareas', () => {

    test('Acepta un título válido', () => {
        expect(isValidTitle('Estudiar DevOps')).toBe(true);
    });

    test('Rechaza un título vacío', () => {
        expect(isValidTitle('')).toBe(false);
    });

    test('Rechaza un título con espacios', () => {
        expect(isValidTitle('   ')).toBe(false);
    });

    test('Rechaza un título numérico', () => {
        expect(isValidTitle(123)).toBe(false);
    });

    test('Rechaza un título demasiado largo', () => {
        expect(isValidTitle('a'.repeat(121))).toBe(false);
    });

    test('Acepta una descripción válida', () => {
        expect(isValidDescription('Prueba')).toBe(true);
    });

    test('Acepta una descripción vacía', () => {
        expect(isValidDescription('')).toBe(true);
    });

    test('Rechaza una descripción demasiado larga', () => {
        expect(isValidDescription('a'.repeat(1001))).toBe(false);
    });

});

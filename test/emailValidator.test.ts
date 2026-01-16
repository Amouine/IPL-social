import { validateEmail } from "../src/emailValidator";

describe('Email Validation', () => {
    test('Doit échouer si pas de @', () => {
        expect(validateEmail('testvinci.be')).toBe(false);
    });
});
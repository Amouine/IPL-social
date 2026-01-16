import { validateEmail } from "../src/emailValidator";

describe('Email Validation', () => {
    test('Doit échouer si pas de @', () => {
        expect(validateEmail('aminevinci.be')).toBe(false);
    });
    test('Doit refuser si l\'adresse contient un espace', () => {
        expect(validateEmail('amine @vinci.be')).toBe(false);
    });
});
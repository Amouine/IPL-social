import { validateEmail } from "../src/emailValidator";

describe("Email Validation", () => {
  test("Doit échouer si pas de @", () => {
    expect(validateEmail("aminevinci.be")).toBe(false);
  });
  test("Doit refuser si l'adresse contient un espace", () => {
    expect(validateEmail("amine @vinci.be")).toBe(false);
  });
  test("Doit refuser s'il n'y a rien avant le @", () => {
    expect(validateEmail("@vinci.be")).toBe(false);
  });
  test("Doit refuser s'il n'y a rien après le @", () => {
    expect(validateEmail("moi@")).toBe(false);
  });
  test("Doit refuser si pas de point après le @", () => {
    expect(validateEmail("moi@vinci")).toBe(false);
  });
  test("Doit refuser si le point est le dernier caractère", () => {
    expect(validateEmail("moi@vinci.")).toBe(false);
  });
  test("Doit accepter une adresse email valide", () => {
    expect(validateEmail("olivier.choquet@vinci.be")).toBe(true);
  });
});

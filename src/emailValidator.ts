export function validateEmail(email: string): boolean {
  if (email.includes(" ")) return false;

  const indexOfAt = email.indexOf("@");
  if (indexOfAt === -1) return false;
  if (indexOfAt === 0) return false;

  const domain = email.substring(indexOfAt + 1);
  if (domain.length === 0) return false;

  const indexOfDot = domain.indexOf(".");
  if (indexOfDot === -1) return false;

  if (domain.endsWith(".")) return false;
  return true;
}

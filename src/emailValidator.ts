export function validateEmail(email: string): boolean {
    const indexOfAt = email.indexOf('@');
    if (indexOfAt === -1) return false;
    return true;
}
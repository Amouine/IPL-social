export function validateEmail(email: string): boolean {
    if (email.includes(' ')) return false;
    const indexOfAt = email.indexOf('@');
    if (indexOfAt === -1) return false;
    return true;
}
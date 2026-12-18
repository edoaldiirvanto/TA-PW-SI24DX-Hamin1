export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function isValidNIK(nik: string): boolean {
  return /^\d{16}$/.test(nik);
}

export function isValidPassword(password: string): boolean {
  return password.length >= 8;
}
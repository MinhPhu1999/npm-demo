const PHONE_REGEX = /^0[2-9][0-9]{8}$/;

export function isPhoneVN(input: unknown): boolean {
  if (typeof input !== "string" || input.trim() === "") return false;

  const cleaned = input.replace(/[\s.\-()]/g, "");
  let number = cleaned;

  if (number.startsWith("+84")) {
    number = "0" + number.slice(3);
  } else if (number.startsWith("0084")) {
    number = "0" + number.slice(4);
  } else if (number.startsWith("84")) {
    number = "0" + number.slice(2);
  }

  return PHONE_REGEX.test(number);
}

export function isVNId(input: unknown): boolean {
  if (typeof input !== "string") return false;

  const trimmed = input.trim();
  return /^[0-9]{9}$/.test(trimmed) || /^[0-9]{12}$/.test(trimmed);
}

const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

export function isEmail(input: unknown): boolean {
  if (typeof input !== "string") return false;

  const email = input.trim();
  if (email.length > 254) return false;

  return EMAIL_REGEX.test(email);
}

export function isValidPassword(input: unknown): boolean {
  if (typeof input !== "string") return false;

  return input.length >= 8 && /[a-zA-Z]/.test(input) && /[0-9]/.test(input);
}

export function isValidUsername(input: unknown): boolean {
  if (typeof input !== "string") return false;

  return /^[a-zA-Z][a-zA-Z0-9._-]{2,19}$/.test(input);
}
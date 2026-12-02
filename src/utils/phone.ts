export const CONGO_PHONE_PREFIX = "+242";

export function normalizeCongoPhone(value: string) {
  return value.replace(/\D/g, "").slice(0, 9);
}

export function isValidCongoPhone(value: string) {
  return /^0[456]\d{7}$/.test(value);
}

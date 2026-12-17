/** Rules shared by the forms and the API routes. */
export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());

export const isPhone = (v: string) => /^\+?\d{10,13}$/.test(v.replace(/[\s-]/g, ""));

export const isStrongPassword = (v: string) =>
  v.length >= 8 && /[a-z]/i.test(v) && /\d/.test(v) && /[^a-z0-9]/i.test(v);

export const isUsername = (v: string) => /^[a-z0-9._]{3,30}$/.test(v);

export const MAX_PHOTO_BYTES = 5 * 1024 * 1024;

export function photoError(file: { type: string; size: number }): string | null {
  if (!["image/png", "image/jpeg"].includes(file.type) || file.size > MAX_PHOTO_BYTES) {
    return "This file is too large. Please use a PNG or JPG under 5MB.";
  }
  return null;
}

export const MESSAGES = {
  email: "Please enter a valid email address.",
  phone: "Please enter a valid mobile number.",
  weakPassword: "Password must be 8+ characters and include a letter, a number, and a symbol.",
  wrongPassword: "Incorrect password. Try again or reset it.",
  wrongCode: "That code didn't match. Try again.",
  accountExists: "An account with this email already exists. Log in instead.",
  usernameTaken: "This username is already taken.",
  usernameFormat: "Use 3-30 lowercase letters, numbers, dots or underscores.",
  photoRequired: "A profile photo is required.",
};


const forbiddenPasswords = ["amG84h6yeQ", "mc9Q20pdjH", "jnT6Q2f8U5"];

export default function isValidPassword(password = "") {
  if (typeof password !== "string") {
    password = String(password);
  }

  // Password must contain exactly 10 characters.
  if (password.length !== 10) return false;

  // Only letters and numbers are allowed.
  if (!/^[a-zA-Z0-9]+$/.test(password)) return false;
  // Password must contain uppercase and lowercase letters.
if (!/[A-Z]/.test(password) || !/[a-z]/.test(password)) {
  return false;
}

  // Forbidden passwords are invalid.
  if (forbiddenPasswords.includes(password)) return false;

  // Password must contain at least 4 different characters.
  const uniqueDigits = new Set(password.match(/\d/g) || []);
if (uniqueDigits.size < 3) return false;
  // Reject directly ascending or descending sequences of 3 digits.
  const digitGroups = password.match(/\d+/g) || [];

for (const group of digitGroups) {
  let ascending = true;
  let descending = true;

  for (let i = 1; i < group.length; i++) {
    const previous = Number(group[i - 1]);
    const current = Number(group[i]);

    if (current !== previous + 1) ascending = false;
    if (current !== previous - 1) descending = false;
  }

  if (group.length > 1 && (ascending || descending)) {
    return false;
  }
}
return true;
}

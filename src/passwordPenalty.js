/**
 * Calculates the sum of penalty points for a given password.
 * Double characters like `aa` count as 1 penalty point, triples and more are 2 points.
 * It returns the sum of penalty points for a password or 0.
 * @param {string} password
 * @returns {number}
 */
export default function penaltyPoints(password = "") {
  if (password == null) return 0;
  // The following line ensures, that password is always a string, like the number 128 -> string "128"
  if (typeof password !== "string") password = String(password);
  let points = 0;
  let count = 1;

  for (let i = 1; i <= password.length; i++) {
    if (password[i] === password[i - 1]) {
      count++;
    } else {
      if (count === 2) {
        points += 1;
      } else if (count >= 3) {
        points += 2;
      }

      count = 1;
    }
  }

  return points;
  }
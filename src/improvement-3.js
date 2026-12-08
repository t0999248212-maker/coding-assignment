export default function findLargestNumber(numbers) {
  if (!Array.isArray(numbers) || numbers.length === 0) {
    return undefined;
  }

  return Math.max(...numbers);
}
export default function cntRbt(ls) {
  if (!Array.isArray(ls)) {
    return 0;
  }

  return ls.filter(item => item === "R").length;
}
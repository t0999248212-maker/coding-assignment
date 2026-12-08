export default function processItems(items) {
  if (!Array.isArray(items)) {
    return [];
  }

  return items.filter(item => item && item.type === "Food");
}
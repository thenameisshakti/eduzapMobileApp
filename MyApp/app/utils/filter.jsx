export function filterOrdersById(orders, searchText) {
  if (!searchText) return orders;

  try {
    // Try regex
    const regex = new RegExp(searchText, "i"); // case-insensitive
    return orders.filter((order) => regex.test(order.orderId));
  } catch (e) {
    // If regex is invalid, fallback to simple includes
    return orders.filter((order) => order.orderId.includes(searchText));
  }
}

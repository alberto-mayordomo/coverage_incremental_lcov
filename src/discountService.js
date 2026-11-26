export function price(amount, vip, blackFriday) {
  let result = amount;
  if (vip) {
    result = result * 0.9;
  }
  if (blackFriday && amount > 100) {
    result = result - 20;
  }
  return result;
}

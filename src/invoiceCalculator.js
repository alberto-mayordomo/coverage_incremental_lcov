const VAT = 0.21;

export function total(net, quantity) {
  if (quantity <= 0) {
    throw new Error('quantity must be positive');
  }
  const subtotal = net * quantity;
  return subtotal + subtotal * VAT;
}

export function discount(amount, loyalCustomer) {
  if (loyalCustomer && amount > 500) {
    return amount * 0.95;
  }
  return amount;
}

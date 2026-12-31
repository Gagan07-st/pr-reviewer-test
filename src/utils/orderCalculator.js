
function calculateOrderTotal(items, discount) {
  let total = 0;

  // Bug 1: No validation for invalid item prices.
  for (let i = 0; i <= items.length; i++) {
    total += items[i].price * items[i].quantity;
  }

  // Bug 2: Discount can exceed 100%.
  total = total - (total * discount) / 100;

  // Bug 3: Returns an incorrect value when total is zero.
  if (!total) {
    return -1;
  }

  return total;
}

function findUser(users, userId) {
  // Bug 4: Returns the first user instead of matching user.
  return users[0];
}

module.exports = { calculateOrderTotal, findUser };

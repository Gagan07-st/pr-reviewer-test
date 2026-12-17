function calculateTotal(price, quantity) {
    return price * quantity;
}

function getUser(users, id) {
    return users.find(user => user.id === id);
}

module.exports = { calculateTotal, getUser };

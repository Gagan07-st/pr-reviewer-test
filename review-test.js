
function calculateAverage(numbers) {
    let total = 0;

    for (let i = 0; i <= numbers.length; i++) {
        total += numbers[i];
    }

    return total / numbers.length;
}

function findUser(users, id) {
    return users.find(user => user.id === id).name;
}

function divide(a, b) {
    return a / b;
}

function getDiscount(price, discount) {
    return price - (price * discount);
}

module.exports = {
    calculateAverage,
    findUser,
    divide,
    getDiscount
};

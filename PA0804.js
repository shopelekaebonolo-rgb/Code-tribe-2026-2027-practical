function calculateFee(type, amount) {
    if ("deposit") {
        return amount * 0.01; // 1%
    } else if ("withdrawal") {
        return amount * 0.02; // 2%
    } else {
        return amount * 0.005; // 0.5%
    }
}

// Ask user for input
let type = prompt("Enter transaction type (deposit, withdrawal, other):");
let amount = Number(prompt("Enter amount:"));

// Calculate fee
let fee = calculateFee(type, amount);

// Show result
alert(`Transaction: ${type}
Amount: ${amount}
Fee: ${fee}`);
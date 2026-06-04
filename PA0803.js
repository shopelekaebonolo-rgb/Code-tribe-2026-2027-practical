let balance = 500;

function deposite(amount) {
    balance = balance + amount;
    console.log(`Withdrawing: ${amount}`);
    console.log(`New balance: ${balance}`);
}

deposite(300);
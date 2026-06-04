


let balance = 500;

function withdraw(amount) {
    balance = balance - amount;
    console.log(`Withdrawing: ${amount}`);
    console.log(`New balance: ${balance}`);
}

withdraw(300);
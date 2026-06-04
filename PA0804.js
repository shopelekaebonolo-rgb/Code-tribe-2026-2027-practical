let balance = 500;
let fee = 50;

function deposite(amount) {
    balance = balance + amount - fee;

    console.log(`Withdrawing: ${amount}`);
    console.log(`New balance: ${balance}`);
}

deposite(300);
let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let evenNumbers = [];
let index = 0;

while (index < numbers.length) {
    if (numbers[index] % 2 === 0) {
        evenNumbers.push(numbers[index]);
    }
    index++;
}

console.log(evenNumbers);


for (let i = 0; i < 10; i++) {
  if (i == 3) {
    continue;
  } else if (i == 6){
    continue;
  } else {
    console.log(i)
  }
}

const number = [12, 24, 44, 7, 3, 20, 15, 4, 6, 1];

for (let i = 0; i < number.length; i++) {
    for (let j = 0; j < number.length - 1; j++) {

        if (number[j] > number[j + 1]) {
            let temp = number[j];
            number[j] = number[j + 1];
            number[j + 1] = temp;
        }

    }
}

console.log(number);

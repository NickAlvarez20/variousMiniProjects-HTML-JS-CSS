const min = 10;
const max = 20;

const array = [];

function createArray(min, max) {
  for (let i = min; i <= max; i++) {
    array.push(i);
  }
}

createArray(min, max);
console.log(array);

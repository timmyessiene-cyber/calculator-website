console.log('we can do Everything AND Anything we want');

const button = document.querySelectorAll('button');

button.forEach(button => {
  button.addEventListener('click', () => {
    console.log(button.innerHTML); // i could also have done (button.textContent) or (button.innerText), all three work.
  });
})

// function displayValue(button) {
//   const showValue = button.textContent;
//   console.log(showValue);
// };

// button.addEventListener('click', displayValue); // works. it's valid.

//document.querySelectorAll('.value1').addEventListener('click', displayValue); works. it's valid.

// value.addEventListener('click', displayValue) ; we can also call it like this, we can target both in the html and the javascript, i'll just assume its an internet problem.

//Learn first, do the exercises in the course before endulging into more complex tasks.


const example = [10, 20, 30];
let total = 0

/*
for (let i = 0; i < example.length; i++) {
  const sum = example[i];
  total += sum;

}

console.log(total);
 this is called the accumulator patter
*/

let newValues = [];

for (let i = 0; i < example.length; i++) {
  const product = example[i];
  newValues.push(product * 2);
}

console.log(newValues); //accumulator patter

//so for now you can see a for loop as "for each.....". this mental model will be preserved until we reach the main "for each loop".

const nums = [10, 20, 30]
// 10 = index 0, 20 = index 1, 30 = index 3.
nums[2] = 99;
console.log(nums);

const numbers = [10, 20, 30, 40, 50];

function getlastValue(numbers) {
  return numbers[4]
}

const foundValue = getlastValue(numbers);
console.log(foundValue);

// the target is specified in the round brackets
// the index value enters the square bracket
// hard-coding indexes doesn't work if the array's length isn't defined, so numbers[4] isn't wrong.

function swapPosition(numbers) {
  const firstValue = numbers[0];
  const lastValue = numbers[4];

  //par precaution, last index of any array = array[array.length - 1].

  numbers[0] = lastValue;
  numbers[4] = firstValue

  return numbers
}

const swapped = swapPosition(numbers);
console.log(swapped); // je suis pas sure.

//learn to save the values weare targeting to manipulate befor bringing any changes.


for (let start = 0; start <= 10; start += 2) {
  const final = start;
  console.log(final);
}

//mistake; saying start === 10 means start only if start = 10. additionaly, it is not within a range. however, if we use start <= 10, we give it a range, plus i understand better; we can't as start to be a variable to be able to change then next we declare it in the condition.

for (let count = 5; count >= 0; count--) {
  console.log(count);
}

const array = [1, 2, 3];
const addedArray = [];

array.forEach(array => {
  const added = array;
  addedArray.push(added + 1);
}) // works

console.log(addedArray);

function addOne(array) {
  const result = [];

  for (let i = 0; i < array.length; i++) {
    const added = array[i];
    result.push(added + 1);
  }

  return result; // i told myself that the new array should be placed back as array.
  //return is a way of breaking the loop when the loop is in a function.

}

console.log(addOne(array)); // i don't really understand this statement




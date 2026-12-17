// // chapter 17 and 20
// // Question 1:
// let emptyArray = [[], []];

// console.log(emptyArray);
// // Question 2:
// let matrix = [
//   [0, 1, 2, 3],
//   [1, 0, 1, 2],
//   [2, 1, 0, 1],
// ];
// console.log(matrix);

// // Question 3:
// for (let i = 1; i <= 10; i++) {
//   console.log(i);
// }

// Question 4:
let num = +prompt("Enter a number to show its multiplication table");

let length = +prompt("Enter table length");

for (let i = 1; i <= length; i++) {
  console.log(num + " x " + i + " = " + num * i);
}

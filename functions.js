// // Functions
// function printHelloword() {
//   console.log("Hello");
// }
// //add two numbers
// function sum(a, b) {
//   //<------------------------ARGUMENTS--> Function de ander (aythe) values num agruments khnde aa
//   const sum = a + b;
//   return sum;
// }
// const result = sum(2, 3); //<----------------------PARAMETERS
// console.log(result, " Sum of two number");

// //chek eligibility to vote
// function eligibilitycheck(age) {
//   if (age >= 18) {
//     console.log("you are eligible to vote " + "=", age);
//   } else {
//     console.log("You are not eliigible to vote " + "=", age);
//   }
// }
// eligibilitycheck(18);
// // even or odd

// console.log("<----------------NUmber is Even or ODD------------------->");

// function isEvenNumber(number) {
//   if (number % 2 === 0) {
//     console.log("It is even", number);
//   } else {
//     console.log("The number is ODD", number);
//   }
// }
// isEvenNumber(6);

// //--------------------------------LOOPS===========================>
// console.log(
//   "_____________________________FOR LOOPS_______________________________",
// );

// let i = 0;
// for (i; i < 4; i++) {
//   console.log("hello world", i);
// }

// // ________________________________________Function inside the loop______________________________

// console.log(
//   "___________________________________Function inside the loop________________________",
// );
// function print(i) {
//   console.log("Hello world print " + i);
// }

// for (i = 0; i < 2; i++) {
//   print(i);
// }

// ---------problem statement----------
// write an function for an element on an array and retun theindex, if teh eleemnt is nt present then reun -1

// let array = [1, 2, 3, 4, 5, 4, 5];
// let count = 0;
// function searchElemet(arr, elmt) {
//   for (let i = 0; i <= arr.length; i++) {
//     if (arr[i] == elmt) {
//       return i;
//     }
//   }
//   return -1;
// }
// const result = searchElemet(array, 2);
// console.log(result);

// function countNumber() {
//   for (let i = 0; i < array.length; i++) {
//     if (array[i] < 0) {
//       count++;
//     }
//   }
//   return count;
// }
// countNumber();
// console.log(count);

// -------------------------------------LARGEST NUMBER------------------------------------------------

// create an function that find the largest number in the array .

let array = [3, 4, 5, 2, 19, 5, 8, 120, 9, 0,-9,3,-1 ];
// let largest = -Infinity;

// function findLargest(arr) {
//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] > largest) {
//       largest = arr[i];
//     }
//   }
//   return largest;
// }
// const lar = findLargest(array);
// console.log(lar);

// --Find the smallert number in the array create funtion for it

function findSmallest(arr) {
  let smalest = +Infinity;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] < smalest) {
      smalest = arr[i];
    }
  }
  return smalest;
}
const smalestNumber = findSmallest(array);
console.log(smalestNumber, "let smalest = +Infinity;");

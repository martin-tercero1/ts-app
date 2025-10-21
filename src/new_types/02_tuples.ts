// Order or limit does not matter in arrays
const prices: (number | string)[] = [1, 2, 3, 4];
prices.push(1);
prices.push("1");

// This tuple should only have two elements with the defined types
// let user: [string, number] = ["martin", 23, 1200];
let user: [string, number, boolean] = ["martin", 23, true];
user = ["martintercero", 24, false];

// user = [12, "marti"]; // incorrect
// user = []; // incorrect
// user = ["martin"]; // incorrect

// we can use destructuring
const [username, age] = user;
console.log(username, age)

// Tuples can define the order of the elements

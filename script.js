let numbers = [1, 2, 3, 4, 5];
let multiplied = numbers.map(num => num * 3);
console.log("Task 1", multiplied);


let nums = [12, 5, 8, 130, 44];
let filtered = nums.filter(num => num > 10);
console.log("Task 2", filtered);


let fruits = ["apple", "banana", "mango"];
console.log("Task 3");
fruits.forEach(fruit => console.log("  Fruit:", fruit));



const users = [
  { name: "Ali", age: 22 },
  { name: "Sara", age: 18 },
  { name: "Ahmed", age: 25 }
];


let names = users.map(user => user.name);
console.log("Task 4", names);


let adults = users.filter(user => user.age >= 18);
console.log("Task 5", adults);


const products = [
  { id: 1, name: "Laptop" },
  { id: 2, name: "Phone" },
  { id: 3, name: "Tablet" }
];
let product = products.find(p => p.id === 2);
console.log("Task 6", product);



const scores = [70, 85, 90, 60];
let allAbove50 = scores.every(score => score > 50);
console.log("Task 7", allAbove50);


const emails = ["test@gmail.com", "hello@yahoo.com", "admin@gmail.com"];
let hasGmail = emails.some(email => email.endsWith("@gmail.com"));
console.log("Task 8", hasGmail);

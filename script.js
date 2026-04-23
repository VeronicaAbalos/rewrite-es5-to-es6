
// STEP 1: Variables (var → let/const)
let name = "John";
const age = 25;
let city = "Manila";

console.log("Name:", name);
console.log("Age:", age);
console.log("City:", city);


// STEP 2: Arrow Functions (ES5 → ES6)
const add = (a, b) => a + b;

const greet = (user) => {
    return `Hello, ${user}`;
};

console.log("Sum:", add(5, 3));
console.log(greet("Maria"));


// STEP 3: Template Literals
const product = "Laptop";
const price = 50000;

console.log(`The product is ${product} and the price is ${price}`);


// STEP 4: Destructuring (Array + Object)

const numbers = [10, 20, 30];
const [first, second, third] = numbers;

console.log(first, second, third);

const student = {
    fullName: "Anna",
    grade: "A",
    age: 20
};

const { fullName, grade } = student;

console.log(fullName);
console.log(grade);

// STEP 5: Spread Operator

const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];

const mergedArray = [...arr1, ...arr2];

console.log("Merged Array:", mergedArray);

const obj1 = { a: 1, b: 2 };
const obj2 = { c: 3 };

const mergedObject = { ...obj1, ...obj2 };

console.log("Merged Object:", mergedObject);

// STEP 6: Default Parameters

const multiply = (a, b = 2) => {
    return a * b;
};

console.log("Multiply:", multiply(5));
console.log("Multiply:", multiply(5, 10));
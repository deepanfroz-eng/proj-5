let name = "deepan";
let age = 27;
let department = "ECE";
let cgpa = 8.5;

console.log("Name: " + name);
console.log("Age: " + age);
console.log("Department: " + department);
console.log("CGPA: " + cgpa);
console.log(`Name: ${name}, Age: ${age}, Department: ${department}, CGPA: ${cgpa}`);


let a = 20;
let b = 10;

console.log("Addition:", a + b);
console.log("Subtraction:", a - b);
console.log("Multiplication:", a * b);
console.log("Division:", a / b);
console.log("Modulus:", a % b);
console.log("Power:", a ** b);


let votingAge = Number(prompt("Enter your age:"));

if (votingAge >= 18) {
console.log("Eligible to vote");
}
else {
console.log("Not eligible");
}


let marks = Number(prompt("Enter marks:"));

if (marks >= 90 && marks <= 100) {
console.log("A");
}
else if (marks >= 80) {
console.log("B");
}
else if (marks >= 70) {
console.log("C");
}
else if (marks >= 60) {
console.log("D");
}
else {
console.log("Fail");
}


let correctUsername = "admin";
let correctPassword = "1234";

let username = prompt("Enter username:");
let password = prompt("Enter password:");

if (username === correctUsername && password === correctPassword) {
console.log("Login successful");
}
else if (username !== correctUsername && password !== correctPassword) {
console.log("Invalid credentials");
}
else if (username !== correctUsername) {
console.log("Invalid username");
}
else {
console.log("Invalid password");
}


let balance = 10000;
let withdrawal = Number(prompt("Enter withdrawal amount:"));

if (withdrawal <= 0) {
console.log("Amount must be greater than 0");
}
else if (withdrawal > balance) {
console.log("Amount cannot exceed balance");
}
else if (withdrawal % 100 !== 0) {
console.log("Amount must be a multiple of ₹100");
}
else {
balance = balance - withdrawal;
console.log("Withdrawal successful");
console.log("Remaining balance:", balance);
}


let number = Number(prompt("Enter a number:"));

for (let i = 1; i <= 10; i++) {
console.log(number + " x " + i + " = " + (number * i));
}


let num = 12345;
let reverse = 0;

while (num > 0) {
let digit = num % 10;
reverse = reverse * 10 + digit;
num = Math.floor(num / 10);
}

console.log("Reverse:", reverse);


let correctOTP = 1234;
let attempts = 0;

while (attempts < 3) {
let otp = Number(prompt("Enter OTP:"));

if (otp === correctOTP) {
console.log("OTP verified");
break;
}
else {
console.log("Try again");
}

attempts++;
}

if (attempts === 3) {
console.log("Account blocked");
}


function calculateSalary(basicSalary, bonus) {
return basicSalary + bonus;
}

console.log(calculateSalary(30000, 5000));


function add(a, b) {
return a + b;
}

function subtract(a, b) {
return a - b;
}

function multiply(a, b) {
return a * b;
}

function divide(a, b) {
return a / b;
}

console.log("Add:", add(20, 10));
console.log("Subtract:", subtract(20, 10));
console.log("Multiply:", multiply(20, 10));
console.log("Divide:", divide(20, 10));


function checkEligibility(age, height, weight) {
if (age >= 21 && height >= 170 && weight >= 70) {
return "Eligible";
}
else {
return "Not eligible";
}
}

console.log(checkEligibility(25, 175, 75));


let cart = ["Laptop", "Mouse", "Keyboard"];

cart.push("Monitor");
cart.splice(1, 1);
cart.unshift("Headset");
cart.pop();

console.log("Final Cart:", cart);


let numbers = [10, 45, 23, 89, 12, 67];
let maximum = numbers[0];

for (let number of numbers) {
if (number > maximum) {
maximum = number;
}
}

console.log("Maximum:", maximum);


let values = [1, 2, 3, 2, 4, 1, 5];
let uniqueValues = [];

for (let value of values) {
if (!uniqueValues.includes(value)) {
uniqueValues.push(value);
}
}

console.log("Unique Values:", uniqueValues);


let employees = [
{ name: "Arun", salary: 30000 },
{ name: "Bala", salary: 50000 },
{ name: "Kumar", salary: 25000 },
{ name: "Ravi", salary: 70000 }
];

let highSalaryEmployees = employees.filter(function(c, i, t) {
return c.salary >= 40000;
});

console.log("Salary >= 40000:", highSalaryEmployees);


let increasedSalary = employees.map(function(c, i, t) {
if (c.salary < 40000) {
return {
...c,
salary: c.salary + 5000
};
}
else {
return {
...c,
salary: c.salary + 10000
};
}
});

console.log("Increased Salary:", increasedSalary);


let totalSalary = employees.reduce(function(acc, c, i, t) {
return acc + c.salary;
}, 0);

console.log("Total Salary:", totalSalary);


let highEarner = employees.some((c, i, t) => {
return c.salary > 100000;
});

console.log("Anyone earning above ₹100000:", highEarner);

let minimumSalary = employees.every((c, i, t) => {
return c.salary >= 20000;
});

console.log("Everyone earning at least ₹20000:", minimumSalary);


let employeeList = [
{
id: 101,
name: "Arun",
department: "IT",
salary: 35000
},
{
id: 102,
name: "Bala",
department: "HR",
salary: 45000
},
{
id: 103,
name: "Kumar",
department: "IT",
salary: 60000
}
];

employeeList.forEach(function(c, i, t) {
console.log("Employee Name:", c.name);
});

let itEmployees = employeeList.filter(function(c, i, t) {
return c.department === "IT";
});

console.log("IT Employees:", itEmployees);

let updatedEmployees = employeeList.map(function(c, i, t) {
return {
...c,
salary: c.salary * 1.10
};
});

console.log("Updated Employees:", updatedEmployees);

let employee45000 = employeeList.find(function(c, i, t) {
return c.salary === 45000;
});

console.log("Employee with ₹45000 salary:", employee45000);

let employeeTotalSalary = employeeList.reduce(function(acc, c, i, t) {
return acc + c.salary;
}, 0);

console.log("Total Salary:", employeeTotalSalary);

let above50000 = employeeList.some(function(c, i, t) {
return c.salary > 50000;
});

console.log("Anyone above ₹50000:", above50000);

let everyoneAbove20000 = employeeList.every(function(c, i, t) {
return c.salary > 20000;
});

console.log("Everyone above ₹20000:", everyoneAbove20000);

let sortedEmployees = [...employeeList].sort(function(a, b) {
return b.salary - a.salary;
});

console.log("Sorted Employees:", sortedEmployees);

employeeList.forEach(function(c, i, t) {
let { name, salary } = c;

console.log("Name:", name);
console.log("Salary:", salary);
});

let newEmployeeList = [...employeeList];

console.log("New Employee List:", newEmployeeList);

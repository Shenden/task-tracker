let taskTitle: string = "Learning TypeScript!!";

console.log(taskTitle);

//taskTitle = 42;

console.log("Welcome to Task Tracker!");
console.log("Version 1.0.0");
console.log("Application started");
console.log("Hello TypeScript world!");
console.log("watching and watching and watching");

/* function calculate(numberOne: number, numberTwo: number) {
return numberOne * numberTwo;

} */

const calculate = (numberOne: number, numberTwo: number) => {
    return numberOne * numberTwo;
}

console.log("your number is: " + calculate(10, 10));

const appName = "Task Tracker";
const appVersion = "1.0.0";

const taskTitle = "";
const taskDescription = "Practice TypeScript fundamentals";
const displaytitle = taskTitle || "Untitled task";
const displayDescription = taskDescription || "No description provided";

/* const priority = 2, är såklart fel då vi säger att värdet är 2,men genom
const priority: number = 2, så säger vi att det är konceptuellt 
ett nr, vilket kan vara 1,2,3 även fast värdet är satt till 2 */
const priority: number = 2;
let priorityLabel: string;

const estimatedMinutes: number = 60;
let spentMinutes: number = 30;
let isCompleted = false;

let remainingMinutes = estimatedMinutes - spentMinutes;
//get percentage of time used
const usedTimePercentage = spentMinutes / estimatedMinutes * 100;

let exceedMinutes = 0;

// Handle exceeded time
if (remainingMinutes < 0) {
    exceedMinutes = -remainingMinutes;
    remainingMinutes = 0;
}

const status = isCompleted ? "Completed" : "Not completed";


switch(priority) {

case 1:
    priorityLabel = "low";
break;

case 2:
    priorityLabel = "medium";
break;

case 3:
    priorityLabel = "high";
break;

default:
    priorityLabel = "Unknown";

}


//high prio

if (priority === 3 && !isCompleted) {
console.log("Warning: This task has high priority!");
}

//Exceeded time

if (spentMinutes > estimatedMinutes ) {
    console.log("Warning: Estimated time exceeded");
}

//out of time
else if (spentMinutes === estimatedMinutes && !isCompleted) {
console.log("Warning: No estimated time remaining!");
} 

if (isCompleted) {
console.log("Great job! This task is completed.")
}


console.log(`
    App name: ${appName} Version: ${appVersion}
    -------------------------------------------

    ///////////////////////////////////////////

    Title: ${displaytitle}
    Description: ${displayDescription}

    Priority: ${priorityLabel}
    Status: ${status}

   ////////////////////////////////////////////

    Estimated time: ${estimatedMinutes} minutes
    Spent time: ${spentMinutes} minutes
    Remaining time: ${remainingMinutes} minutes
    Time used: ${usedTimePercentage}%
    Exceeded time: ${exceedMinutes} minutes

    `);


    /* let taskTitle: string = "Learning TypeScript!!";

console.log(taskTitle);
 */
//taskTitle = 42;

/* console.log("Welcome to Task Tracker!");
console.log("Version 1.0.0");
console.log("Application started");
console.log("Hello TypeScript world!");
console.log("watching and watching and watching"); */

/* function calculate(numberOne: number, numberTwo: number) {
return numberOne * numberTwo;

} */
/* 
const calculate = (numberOne: number, numberTwo: number) => {
    return numberOne * numberTwo;
}

console.log("your number is: " + calculate(10, 10));

 */

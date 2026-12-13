// ========================================
// Types
// ========================================

type Task = {
  id: string;
  title: string;
  description?: string;
  priority: number;
  isCompleted: boolean;
  estimatedMinutes: number;
  spentMinutes: number;
  createdAT: string;
};

/* Reminders for me
what goes OUT/returns of the function:

function myTaskId(id: string): Task {} - when we want to return a single object
function filterMyTasks( query: string): Task[] - when we want to return an array of multiple objects

function displayTasks(taskList: Task[]): void { - here Task[] what goes INTO the functiom

*/
// ========================================
// Data
// ========================================

const tasks: Task[] = []; //skapar vår array där vi kommer lägga till våra tasks, men nu satt till tom och använder sig av Task type

// ========================================
// Functions
// ========================================


// Validaton

function validateTask(
  title: string,
  priority: number,
  estimatedMinutes: number,
): boolean {

  if (title.trim() === "") {
    console.log("task title cannot be empty");
    return false;
  }

  if (![1, 2, 3].includes(priority)) {
    console.log("prority must be of value 1, 2 or 3");
    return false;
  }

  return true;
}

function addTask(
  title: string,
  description: string,
  priority: number,
  estimatedMinutes: number,
): Task {
  //returna det färdiga objektet

  const task: Task = {
    //skapar en task i en variabel som är ett objekt som vi fyller med information som ska in i den.
    id: crypto.randomUUID(),
    title,
    priority,
    description: description?.trim() || undefined,
    estimatedMinutes,
    spentMinutes: 0,
    isCompleted: false,
    createdAT: new Date().toISOString(),
  };

   tasks.push(task);
  console.log(`task added: ${task.title}`);

  return task;
}

//hämta alla uppgifter

function getTask(): Task[] {
  return tasks;
}


// Visa alla tasks

function displayTasks(taskList: Task[]): void {
    console.log(`\n-----TASK LIST ----------
            `);

    if(tasks.length === 0) {
        console.log("Task list is empty");
    } else {
        taskList.forEach((task, index) => {
            console.log(`${index+1}. ${task.title}`);
        })
    }
}

//hämta specifik task

function getTaskById(id: string): Task | undefined {
  return tasks.find((task) => task.id === id);
}

// sök task

function searchTasks(query: string): Task[] {

    const searchQuery = query.toLowerCase();

    console.log(`
        You searched for: "${query}"`);

    return tasks.filter((task) => task.title.toLowerCase().includes(searchQuery));
}

// hämta pending tasks

function getPendingTasks(): Task[] {
    return tasks.filter((task) => !task.isCompleted);
}

//hämta completed tasks 

function getCompletedTasks(): Task[] {
return tasks.filter((task) => task.isCompleted);
}


// uppdatera task

function updateTask(id: string, title: string, priority: number, estimatedMinutes: number, description?: string): void {

    const task = getTaskById(id); 

    if(!task) {
        console.log("Task not found");
        return;
    }

    task.title = title.trim();
    task.description = description?.trim() || undefined;
    task.priority = priority;
    task.estimatedMinutes = estimatedMinutes;

    console.log(`\n Task updated: ${task.title}`);
}

// Slutförd task

function completedTask(id: string): void {

  const task = getTaskById(id);

  if (!task) {
    console.log(`task not found`);
    return;
  }

  task.isCompleted = true;

  console.log(`task completed: ${task.title}`);
}


// Remove task

function removeTask(id: string): void {

  const index = tasks.findIndex((task) => task.id === id);

  if (index === -1) {
    console.log("task not found");
    return;
  }

  tasks.splice(index, 1);
  console.log(`Task removed`);
}

// rensa task array 

function clearAllTasks(tasks: Task[]): void {
tasks.length = 0;
}

// ========================================
// Application
// ========================================

// create tasks

console.log("\n------------tasks added----------");

const firstTask = addTask("learn typescript - first task","", 2, 40);
const secondTask = addTask("Learn about Git - second task","", 1, 20);
const thirdTask = addTask("Trying to understand - third task","", 1, 20);
const fourthTask = addTask("Read documentst - fourth task","", 2, 60);
const fifthTask = addTask("take a break - fifth task","", 1, 30);
const sixthTask = addTask("wash clothes - sixth task","", 1, 60);

//Read
/* console.log("\n----------all tasks----------");
console.log(getTask()); */

// Display alla task

displayTasks(getTask());

// hitta task via id

console.log("---------find task---------");
console.log(getTaskById(firstTask.id));

// updated task

console.log("\n----------updated task----------------");
updateTask(thirdTask.id, "updated third", 1, 25);

// update a task as completed 

console.log("----------complete task----------");

console.log(completedTask(secondTask.id));
console.log(completedTask(sixthTask.id));

// sökt task

console.log("\n ---------search tasks----------------");
console.log(searchTasks("typescript"));

// filtrera ut tasks med isCompleted = false

console.log("\n---------pending tasks------------")

console.log(getPendingTasks());


// filtrera ut färdiga/completed tasks

console.log("\n------completed tasks--------------");

console.log(getCompletedTasks());

// Delete

console.log("---------remove task-----------");

console.log(removeTask(secondTask.id));

// rensa Tasks array

/* clearAllTasks(tasks);
console.log("Task list have been cleared"); */

// Final result

console.log("\n-----------printing out all tasks--------")
console.log(getTask());

















/* console.log(tasks);
//console.log(firstTask);
//console.log(secondTask);

//console.log(getTaskById(secondTask.id));
//console.log("invalid id");

removeTask(firstTask.id);
console.log(tasks); */

/* const appName = "Task Tracker";
const appVersion = "1.0.0";

console.log(`
    ///////////////${appName} V.${appVersion} //////////////
    `);

const tasks: string[] = [
  "Learn TypeScript",
  "Practice CSS",
  "Learn Git",
  "Update Portfolio",
  "Read Documentation",
];

// Task EXIST

function taskExists(title: string): boolean {
  return tasks.includes(title);
}

//ADD TASK FUNCTION

function addTask(title: string): void {
  const trimmedTitle = title.trim();

  if (trimmedTitle === "") {
    console.log("Task title cannot be empty!!");
    return;
  }

  /*  if (tasks.includes(trimmedTitle)) {
    console.log(`Task: ${trimmedTitle} already exist`);
    return;

  } 

  if (taskExists(trimmedTitle)) {
    console.log(`Task: ${trimmedTitle} already exist`);
    return;
  }

  tasks.push(trimmedTitle);
  console.log(`Task added: ${trimmedTitle}`);
}

// Remove task

function removeTask(title: string): void {
  const index = tasks.indexOf(title);

  if (index === -1) {
    //om title/task inte existerar
    console.log("Task not found");
    return;
  }
  //annars radera elementet med position index i tasks arrayen
  tasks.splice(index, 1);
  console.log(`Task removed: ${title}`);
}

// Get totals tasks count

/* parametern taskArr är arrayen med tasks och vi sätter type string[] och ger den defaultvärde tasks (namnet på vår tasks array)
så när vi kallar på den getTaskCount() behöver vi inte skriva getTaskCount(tasks) 
function getTaskCount(taskArr: string[] = tasks): number {
  return taskArr.length;
}

// Search/filter function
/*
- Utan {}: JavaScript returnerar automatiskt.
- Med {}: Du måste skriva return själv.


function searchTasks(query: string): string[] {
  //returns en array of strings
  const searchQuery = query.toLowerCase();

  return tasks.filter((task) => task.toLowerCase().includes(searchQuery));
}

// sort function

function getSortedTasks(): string[] {
  //sortera tasks arrayen
  return tasks.toSorted();
}

// Display a task list

function displayTasks(taskArr: string[] = tasks): void {
  //returnar inget, därav void

  if (taskArr.length === 0) {
    console.log("No tasks available.");
  } else {
    taskArr.forEach((task, index) => {
      console.log(`${index + 1}. ${task}`);
    });
  }

  console.log(`
--------------------------------
Total tasks: ${getTaskCount(taskArr)}
================================
`);
}

// Create a backup
function getBackup(): string[] {
  return [...tasks];
}

//Remove all tasks

function clearTasks(): void {
  tasks.splice(0, tasks.length);

  console.log("all tasks removed");
}

// Application

// Add tasks
console.log("\n--- Add tasks ---");

addTask("Update Portfolio");
addTask("  Pick up papers ");
addTask("");

console.log("\n--- Remove tasks ---");

removeTask("Learn Git");
removeTask("read documentation");

// Check if tasks exist
console.log("\n--- Check tasks ---");
console.log(`Pracice CSS exists: ${taskExists("Practice CSS")}`);
console.log(`Andre exists: ${taskExists("Andre")}`);

// Display all tasks
console.log("\n--- All tasks ---");

displayTasks();

// Display task count
console.log("\n--- Task count ---");

console.log(`Total tasks: ${getTaskCount()}`);

// Search for tasks
console.log("\n--- Search results: CSS ---");
displayTasks(searchTasks("css"));

//hmmm

// Search without matches
console.log("\n--- Search results: Java ---");

displayTasks(searchTasks("Java")); //sök igenom tasks array

// Display sorted tasks
console.log("\n--- Sorted tasks ---");

displayTasks(getSortedTasks()); //sortera tasks array

// Verify that the original order is unchanged
console.log("\n--- Original task order ---");

displayTasks();

// Create a backup
console.log("\n--- Backup ---");

const backupTasks = getBackup();

backupTasks.push("Backup task");

console.log("Original tasks:", tasks);
console.log("Backup tasks:", backupTasks);

// Clear all tasks
console.log("\n--- Clear tasks ---");

clearTasks();

displayTasks();

// Add tasks to the empty list
console.log("\n--- Add new tasks ---");

addTask("Learn TypeScript");
addTask("Learn Git"); */

// Trying Objects using type
/* type User = {
  id: number;
  name: string;
  isAdmin: boolean;
};

const usersArray = [
  {
    id: 1,
    name: "Andre",
    isAdmin: true,
  },
  {
    id: 2,
    name: "Robban",
    isAdmin: true,
  },
];

function getuserAdmins(userarr: User[]): string[] {
  const admins = userarr
    .filter((user) => user.isAdmin)
    .map((user) => user.name);

  return admins;
}

//call funciton and store it in admin
const admins = getuserAdmins(usersArray);

//check and print result
if (admins.length === 0) {
  console.log("No users with admin rights");
} else {
  console.log(`Users with admin rights: ${admins.join(", ")}`);
}


//testing to return an number array

function myNumbers(number: number): number[] {
    return [number, number + 1, number + 2];
}

console.log(myNumbers(10)); */

/* 
 ONSDAG ARRAYER 

// Create array with tasks
const tasks: string[] = [
  "Learn TypeScript",
  "Practice CSS",
  "Learn Git",
  "Update Portfolio",
  "Read Documentation",
  
];

// Add new task

const newTask = "Buy GTA 6";
//const newTaskIndex = tasks.indexOf(newTask);

console.log(" -------------ADDED TASK-------");
if (!tasks.includes(newTask)) {
  //if it don´t exist, push the task
  tasks.push(newTask);
  console.log(`
    new Task added: ${newTask}
    `);
} else {
  console.log(`
    Alert: Task already exists!
    `);
}

// Remove task

const taskToRemove = "Read Documentation";
const taskToRemoveIndex = tasks.indexOf(taskToRemove); //find the index of taskToRemove in the tasks array

console.log(" -----------REMOVED TASK--------");

if (taskToRemoveIndex == -1) {
  //if it exists...
  tasks.splice(taskToRemoveIndex, 1); // remove the item on the current index
  console.log(`
    Task removed: ${taskToRemove}
    `);
} else if (taskToRemoveIndex == -1) {
  // if it does not exists...
  console.log(`
    Task not found! 
    `);
}

// Search task

const searchTask = "Water the plants";
console.log(" -------------------SEARCH-------");

if (tasks.includes(searchTask)) {
  // look in tasks array for searchTask...
  console.log(`
        Search: ${searchTask}
        Result: Task found!
        `);
} else {
  console.log(`
         Search: ${searchTask}
        Result: Task not found!
        `);
}

// Loop out the tasks

console.log("-----------------LOOP OUT TASKS---");

for (let i = 0; i < tasks.length; i++) {
  console.log(`
        ${i + 1}. ${tasks[i]}
        `);
}

const numberOfTasks = tasks.length;
console.log("-----------------TASK STATUS-------");

if (!tasks.length) {
  console.log(`
        Task Status: No tasks added`);
} else {
  console.log(`
         You have lot of tasks!
         Total tasks: ${numberOfTasks}
        `);
}



// COPY the array

const backupTasks = [...tasks, "Learn Python"];
console.log(tasks);
console.log(backupTasks); */

////////MÅNDAG - TISDAG

/* const taskTitle = "Learn TypeScript";
const taskDescription = "Practice TypeScript fundamentals";
const displaytitle = taskTitle || "Untitled task";
const displayDescription = taskDescription || "No description provided"; */

/* const priority = 2, är såklart fel då vi säger att värdet är 2,men genom
const priority: number = 2, så säger vi att det är konceptuellt 
ett nr, vilket kan vara 1,2,3 även fast värdet är satt till 2 */
/* const priority: number = 2;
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

    Task: ${displaytitle}
    Description: ${displayDescription}

    Priority: ${priorityLabel}
    Status: ${status}

   ////////////////////////////////////////////

    Estimated time: ${estimatedMinutes} minutes
    Spent time: ${spentMinutes} minutes
    Remaining time: ${remainingMinutes} minutes
    Time used: ${usedTimePercentage}%
    Exceeded time: ${exceedMinutes} minutes

    `); */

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

/* const tasks = [
    "test 1", 
    "test 2",
    "test 3"
]

for (const task of tasks) {
    console.log(task);
}

for (let row = 1; row <= 3; row++) {
    for(let col = 1; col <=3; col++) {
        console.log(row,col);
    }
} */


let todoList = [];

// Arrow Function - Get Current Date & Time
const getDateTime = () => {
    const now = new Date();
    return now.toLocaleString();
};

// Function to Add Task
function addTask(task) {

    // Regex Validation (Only letters, numbers and spaces)
    const regex = /^[A-Za-z0-9 ]{3,50}$/;

    if (!regex.test(task)) {
        console.log("❌ Invalid Task!");
        return;
    }

    const newTask = {
        id: Date.now(),
        task: task,
        completed: false,
        createdAt: getDateTime()
    };

    todoList.push(newTask);

    console.log(`✅ Task Added: ${task}`);
}

// Function to Display Tasks
function displayTasks() {

    console.log("\n========== TO-DO LIST ==========");

    if (todoList.length === 0) {
        console.log("No Tasks Available.");
        return;
    }

    todoList.forEach((item, index) => {

        let status = item.completed ? "Completed ✅" : "Pending ❌";

        console.log(`
Task ${index + 1}
ID        : ${item.id}
Task      : ${item.task}
Status    : ${status}
Created At: ${item.createdAt}
-------------------------------
`);
    });
}

// Function to Complete Task
function completeTask(id) {

    const task = todoList.find(item => item.id === id);

    if (task) {
        task.completed = true;
        console.log(`✔ "${task.task}" marked as Completed.`);
    } else {
        console.log("Task Not Found.");
    }
}

// Function to Delete Task
function deleteTask(id) {

    const before = todoList.length;

    todoList = todoList.filter(item => item.id !== id);

    if (todoList.length < before) {
        console.log("🗑 Task Deleted.");
    } else {
        console.log("Task Not Found.");
    }
}

// Function to Search Task using Regex
function searchTask(keyword) {

    console.log(`\nSearching for "${keyword}"...`);

    const regex = new RegExp(keyword, "i");

    const result = todoList.filter(item => regex.test(item.task));

    if (result.length === 0) {
        console.log("No Matching Task Found.");
        return;
    }

    result.forEach(item => {
        console.log(`✔ ${item.task}`);
    });
}

// Scope Example
function scopeExample() {

    let message = "This variable exists only inside this function.";

    console.log("\nScope Example:");
    console.log(message);
}

// ======================
// PROGRAM EXECUTION
// ======================

console.log("WELCOME TO SIMPLE TO-DO LIST");
console.log("--------------------------------");

scopeExample();

// Add Tasks
addTask("Complete JavaScript Assignment");
addTask("Buy Groceries");
addTask("Practice Coding");
addTask("Go To Gym");

// Display Tasks
displayTasks();

// Complete First Task
completeTask(todoList[0].id);

// Display Again
displayTasks();

// Search Task
searchTask("Gym");

// Delete Second Task
deleteTask(todoList[1].id);

// Display Final List
displayTasks();

// Template Literal Example
console.log(`
=================================
Total Tasks : ${todoList.length}
Current Time: ${getDateTime()}
=================================
`);
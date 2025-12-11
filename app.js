const path = require("path");
const taskManager = require("./taskManager");
const fileHandler = require("./fileHandler");

// Path to tasks.json
const filePath = path.join(__dirname, "tasks.json");

// 1. Load existing tasks
let tasks = fileHandler.loadTasks(filePath);

// 2. Add new tasks
taskManager.addTask(tasks, "Finish LaunchCode assignment");
taskManager.addTask(tasks, "Study Node.js modules");
taskManager.addTask(tasks, "Take a break and drink water");

// 3. List tasks
taskManager.listTasks(tasks);

// 4. Save updated tasks
fileHandler.saveTasks(filePath, tasks);

console.log("Tasks saved!");

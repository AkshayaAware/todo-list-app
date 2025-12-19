const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// Load tasks from localStorage on page load
document.addEventListener("DOMContentLoaded", loadTasks);

addBtn.addEventListener("click", addTask);
taskInput.addEventListener("keypress", function(e) {
    if (e.key === "Enter") addTask();
});

function addTask() {
    const task = taskInput.value.trim();
    if (!task) {
        alert("Please enter a task");
        return;
    }

    const li = createTaskElement(task);
    taskList.appendChild(li);
    saveTask(task);

    taskInput.value = "";
}

function createTaskElement(task, completed = false) {
    const li = document.createElement("li");
    li.textContent = task;
    if (completed) li.classList.add("completed");

    // Complete on click
    li.addEventListener("click", () => {
        li.classList.toggle("completed");
        updateLocalStorage();
    });

    // Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("delete-btn");
    deleteBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        li.remove();
        updateLocalStorage();
    });

    li.appendChild(deleteBtn);
    return li;
}

function saveTask(task) {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.push({ task, completed: false });
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateLocalStorage() {
    const tasks = [];
    taskList.querySelectorAll("li").forEach(li => {
        const text = li.firstChild.textContent;
        const completed = li.classList.contains("completed");
        tasks.push({ task: text, completed });
    });
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.forEach(item => {
        const li = createTaskElement(item.task, item.completed);
        taskList.appendChild(li);
    });
}

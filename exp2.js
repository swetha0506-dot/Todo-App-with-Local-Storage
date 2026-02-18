const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");
const clearAll = document.getElementById("clearAll");

// Load tasks on page load
document.addEventListener("DOMContentLoaded", loadTasks);

addBtn.addEventListener("click", addTask);
clearAll.addEventListener("click", clearTasks);

function addTask() {
    const taskText = taskInput.value.trim();
    if (taskText === "") return;

    const task = {
        text: taskText,
        completed: false
    };

    saveTask(task);
    createTaskElement(task);
    updateCount();

    taskInput.value = "";
}

function createTaskElement(task) {
    const li = document.createElement("li");
    li.textContent = task.text;

    if (task.completed) {
        li.classList.add("completed");
    }

    const btnDiv = document.createElement("div");
    btnDiv.classList.add("task-buttons");

    const completeBtn = document.createElement("button");
    completeBtn.textContent = "✔";
    completeBtn.classList.add("complete-btn");

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "✖";
    deleteBtn.classList.add("delete-btn");

    completeBtn.onclick = () => {
        li.classList.toggle("completed");
        updateLocalStorage();

        if (li.classList.contains("completed")) {
            celebrateTask(li);
        }
    };

    deleteBtn.onclick = () => {
        li.remove();
        updateLocalStorage();
        updateCount();
    };

    btnDiv.appendChild(completeBtn);
    btnDiv.appendChild(deleteBtn);
    li.appendChild(btnDiv);

    taskList.appendChild(li);
}

function saveTask(task) {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.push(task);
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.forEach(task => createTaskElement(task));
    updateCount();
}

function updateLocalStorage() {
    let tasks = [];
    document.querySelectorAll("li").forEach(li => {
        tasks.push({
            text: li.firstChild.textContent,
            completed: li.classList.contains("completed")
        });
    });
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function clearTasks() {
    localStorage.removeItem("tasks");
    taskList.innerHTML = "";
    updateCount();
}

function updateCount() {
    const total = document.querySelectorAll("li").length;
    taskCount.textContent = `${total} Task${total !== 1 ? 's' : ''}`;
}

/* 🎉 Celebration Function */

function celebrateTask(element) {
    const rect = element.getBoundingClientRect();

    const emoji = document.createElement("div");
    emoji.textContent = "🎉";
    emoji.classList.add("celebrate");

    emoji.style.left = rect.left + rect.width / 2 + "px";
    emoji.style.top = rect.top + "px";

    document.body.appendChild(emoji);

    setTimeout(() => {
        emoji.remove();
    }, 800);
}

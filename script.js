let taskList = document.getElementById("taskList");

// Load saved tasks when page loads
window.onload = loadTasks;

function addTask() {
  let taskInput = document.getElementById("taskInput");
  let taskText = taskInput.value;

  if (taskText === "") {
    alert("Please enter a task");
    return;
  }

  createTask(taskText);
  saveTask(taskText);
  taskInput.value = "";
}

function createTask(taskText) {
  let li = document.createElement("li");

  li.innerHTML = `
    <span onclick="toggleTask(this)">${taskText}</span>
    <button onclick="deleteTask(this)">X</button>
  `;

  taskList.appendChild(li);
}

function deleteTask(btn) {
  let li = btn.parentElement;
  li.remove();
  removeFromStorage(li.innerText.replace("X",""));
}

function toggleTask(task) {
  task.classList.toggle("completed");
}

function saveTask(task) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach(task => createTask(task));
}

function removeFromStorage(task) {
  let tasks = JSON.parse(localStorage.getItem("tasks"));
  tasks = tasks.filter(t => t !== task);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Load tasks from localStorage
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
const taskList = document.getElementById("taskList");

// Display tasks
function displayTasks() {
  taskList.innerHTML = "";
  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = "flex justify-between items-center p-3";

    li.innerHTML = `
      <span class="${task.completed ? 'line-through text-gray-400' : ''}">
        ${task.text}
      </span>
      <div>
        <button onclick="toggleTask(${index})" class="text-green-600 mr-2">✔</button>
        <button onclick="deleteTask(${index})" class="text-red-500">✖</button>
      </div>
    `;
    taskList.appendChild(li);
  });
}

// Add task
function addTask() {
  const input = document.getElementById("taskInput");
  const text = input.value.trim();
  if (text === "") return alert("Please enter a task!");
  
  tasks.unshift({ text, completed: false });
  input.value = "";
  saveTasks();
  displayTasks();
}

// Toggle complete
function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  displayTasks();
}

// Delete task
function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  displayTasks();
}

// Save to localStorage
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Initialize
displayTasks();

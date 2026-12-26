
const API_URL = "YOUR_API_INVOKE_URL";

const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

// Load tasks from DynamoDB
async function loadTasks() {
    try {
        const response = await fetch(`${API_URL}/tasks`);
        const tasks = await response.json();

        taskList.innerHTML = "";

        tasks.forEach(task => {
            displayTask(task);
        });
    } catch (error) {
        console.error("Error loading tasks:", error);
    }
}

// Display a task
function displayTask(task) {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = task.title;

    if (task.completed) {
        span.style.textDecoration = "line-through";
    }

    span.onclick = () => updateTask(task.taskId, !task.completed);

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.onclick = () => deleteTask(task.taskId);

    li.appendChild(span);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);
}

// Add a new task
async function addTask() {
    const title = taskInput.value.trim();

    if (!title) {
        alert("Please enter a task");
        return;
    }

    try {
        const response = await fetch(`${API_URL}/tasks`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ title })
        });

        if (!response.ok) {
            throw new Error("Failed to add task");
        }

        taskInput.value = "";
        loadTasks();
    } catch (error) {
        console.error("Error adding task:", error);
        alert("Could not add task");
    }
}

// Update task completion
async function updateTask(taskId, completed) {
    try {
        await fetch(`${API_URL}/tasks/${taskId}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ completed })
        });

        loadTasks();
    } catch (error) {
        console.error("Error updating task:", error);
    }
}

// Delete a task
async function deleteTask(taskId) {
    try {
        await fetch(`${API_URL}/tasks/${taskId}`, {
            method: "DELETE"
        });

        loadTasks();
    } catch (error) {
        console.error("Error deleting task:", error);
    }
}

addTaskBtn.addEventListener("click", addTask);

// Load saved tasks when page opens
loadTasks();








































 

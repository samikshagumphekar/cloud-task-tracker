
const API_URL = "https://hebxq19xs0.execute-api.ap-south-1.amazonaws.com";

const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addButton");
const taskList = document.getElementById("taskList");

// Load tasks from AWS DynamoDB
async function loadTasks() {
    try {
        const response = await fetch(`${API_URL}/tasks`);

        if (!response.ok) {
            throw new Error("Failed to load tasks");
        }

        const tasks = await response.json();

        taskList.innerHTML = "";

        tasks.forEach(task => displayTask(task));

    } catch (error) {
        console.error("Error loading tasks:", error);
    }
}

// Display task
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

// Add task to AWS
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
        await loadTasks();

    } catch (error) {
        console.error("Error adding task:", error);
        alert("Could not add task");
    }
}

// Update task status
async function updateTask(taskId, completed) {
    try {
        const response = await fetch(`${API_URL}/tasks/${taskId}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ completed })
        });

        if (!response.ok) {
            throw new Error("Failed to update task");
        }

        await loadTasks();

    } catch (error) {
        console.error("Error updating task:", error);
    }
}

// Delete task
async function deleteTask(taskId) {
    try {
        const response = await fetch(`${API_URL}/tasks/${taskId}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Failed to delete task");
        }

        await loadTasks();

    } catch (error) {
        console.error("Error deleting task:", error);
    }
}

// Add button click event
addTaskBtn.addEventListener("click", addTask);

// Load tasks when website opens
loadTasks();

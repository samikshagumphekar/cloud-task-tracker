const API_URL = "https://hebxq19xs0.execute-api.ap-south-1.amazonaws.com";

const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addButton");
const taskList = document.getElementById("taskList");

async function loadTasks() {
    try {
        const response = await fetch(`${API_URL}/tasks`);

        if (!response.ok) {
            throw new Error(`Failed to load tasks: ${response.status}`);
        }

        const tasks = await response.json();
        taskList.innerHTML = "";
        tasks.forEach(displayTask);
    } catch (error) {
        console.error("Error loading tasks:", error);
    }
}

function displayTask(task) {
    const li = document.createElement("li");
    const span = document.createElement("span");

    span.textContent = task.title;

    if (task.completed) {
        span.style.textDecoration = "line-through";
    }

    span.onclick = () => updateTask(task.taskID, !task.completed);

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.onclick = () => deleteTask(task.taskID);

    li.appendChild(span);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
}

async function addTask() {
    const title = taskInput.value.trim();

    if (!title) {
        alert("Please enter a task");
        return;
    }

    try {
        const response = await fetch(`${API_URL}/tasks`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ title })
        });

        if (!response.ok) {
            throw new Error(`Failed to add task: ${response.status}`);
        }

        taskInput.value = "";
        await loadTasks();
    } catch (error) {
        console.error("Error adding task:", error);
        alert("Could not add task");
    }
}

async function updateTask(taskId, completed) {
    try {
        const response = await fetch(
            `${API_URL}/tasks/${encodeURIComponent(taskId)}`,
            {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ completed })
            }
        );

        if (!response.ok) {
            throw new Error(`Failed to update task: ${response.status}`);
        }

        await loadTasks();
    } catch (error) {
        console.error("Error updating task:", error);
        alert("Could not update task");
    }
}

async function deleteTask(taskId) {
    try {
        const response = await fetch(
            `${API_URL}/tasks/${encodeURIComponent(taskId)}`,
            { method: "DELETE" }
        );

        if (!response.ok) {
            throw new Error(`Failed to delete task: ${response.status}`);
        }

        await loadTasks();
    } catch (error) {
        console.error("Error deleting task:", error);
        alert("Could not delete task");
    }
}

addTaskBtn.addEventListener("click", addTask);
loadTasks();
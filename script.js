
const API_URL = "https://hebxq19xs0.execute-api.ap-south-1.amazonaws.com";

const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addButton");
const taskList = document.getElementById("taskList");

// Load all tasks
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

// Display individual task
function displayTask(task) {
    const li = document.createElement("li");
    const span = document.createElement("span");

    span.textContent = task.title;

    if (task.completed) {
        span.style.textDecoration = "line-through";
    }

    // Click task to mark completed or incomplete
    span.onclick = () => updateTask(task.taskID, {
        completed: !task.completed
    });

    // Edit button
    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";

    editBtn.onclick = () => editTask(task);

    // Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    deleteBtn.onclick = () => deleteTask(task.taskID);

    li.appendChild(span);
    li.appendChild(editBtn);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);
}

// Add new task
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
            throw new Error(`Failed to add task: ${response.status}`);
        }

        taskInput.value = "";
        await loadTasks();

    } catch (error) {
        console.error("Error adding task:", error);
        alert("Could not add task");
    }
}

// Edit task name
async function editTask(task) {
    const newTitle = prompt("Enter the new task name:", task.title);

    if (newTitle === null) {
        return;
    }

    if (!newTitle.trim()) {
        alert("Task name cannot be empty");
        return;
    }

    await updateTask(task.taskID, {
        title: newTitle.trim()
    });
}

// Update task
async function updateTask(taskId, updateData) {
    try {
        const response = await fetch(
            `${API_URL}/tasks/${encodeURIComponent(taskId)}`,
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(updateData)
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

// Delete task
async function deleteTask(taskId) {
    try {
        const response = await fetch(
            `${API_URL}/tasks/${encodeURIComponent(taskId)}`,
            {
                method: "DELETE"
            }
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

// Button event
addTaskBtn.addEventListener("click", addTask);

// Load tasks when page opens
loadTasks();

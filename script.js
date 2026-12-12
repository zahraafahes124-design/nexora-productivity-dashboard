/* ==========================================================================
   1. DOM ELEMENTS SELECTION
   ========================================================================== */
const addBtn = document.getElementById("addBtn");
const inputArea = document.getElementById("inputArea");
const taskInput = document.getElementById("taskInput");
const saveTask = document.getElementById("saveTask");
const taskList = document.getElementById("taskList");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");

const progressNumber = document.getElementById("progressNumber");
const progressText = document.getElementById("progressText");
const progressFill = document.getElementById("progressFill");

const themeBtn = document.getElementById("themeBtn");
const clock = document.getElementById("clock");
const successMessage = document.getElementById("successMessage");

// State Array Engine (Persist from Local Storage)
let tasks = JSON.parse(localStorage.getItem("nexoraTasks")) || [];

/* ==========================================================================
   2. INPUT INTERACTION & EVENT LISTENERS
   ========================================================================== */
/* Toggle Input Visibility */
addBtn.addEventListener("click", () => {
    inputArea.classList.toggle("active");
    if (inputArea.classList.contains("active")) {
        taskInput.focus();
    }
});

/* Trigger New Task Add Actions */
saveTask.addEventListener("click", addTask);
taskInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        addTask();
    }
});

/* Core Add Task Logical Function */
function addTask() {
    const text = taskInput.value.trim();
    if (text === "") {
        taskInput.focus();
        return;
    }

    tasks.push({
        id: Date.now(),
        text: text,
        completed: false
    });

    taskInput.value = "";
    saveData();
    renderTasks();
}

/* ==========================================================================
   3. REACTIVE UI RENDERING ENGINE
   ========================================================================== */
function renderTasks() {
    taskList.innerHTML = "";

    tasks.forEach(task => {
        const taskElement = document.createElement("div");
        taskElement.className = `task ${task.completed ? "completed" : ""}`;
        taskElement.innerHTML = `
            <div class="check">${task.completed ? "✓" : ""}</div>
            <span class="task-text">${task.text}</span>
            <button class="delete">✕</button>
        `;

        /* Event: Toggle Complete Status */
        taskElement.querySelector(".check").addEventListener("click", () => {
            task.completed = !task.completed;
            saveData();
            renderTasks();
            checkAllCompleted();
        });

        /* Event: Delete Task with Animation */
        taskElement.querySelector(".delete").addEventListener("click", () => {
            taskElement.style.transform = "translateX(100px)";
            taskElement.style.opacity = "0";

            setTimeout(() => {
                tasks = tasks.filter(t => t.id !== task.id);
                saveData();
                renderTasks();
            }, 300);
        });

        taskList.appendChild(taskElement);
    });

    updateStats();
}

/* ==========================================================================
   4. DATA PROCESSING & PERSISTENT SYNC
   ========================================================================== */
/* Crunch Dashboard Analytics Metrics */
function updateStats() {
    const total = tasks.length;
    const completed = tasks.filter(task => task.completed).length;
    const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

    totalTasks.textContent = total;
    completedTasks.textContent = completed;
    progressNumber.textContent = percentage + "%";
    progressText.textContent = percentage + "%";
    progressFill.style.width = percentage + "%";
}

/* Local Storage Storage Sync Execution */
function saveData() {
    localStorage.setItem("nexoraTasks", JSON.stringify(tasks));
}

/* Control Success Completion Toast Trigger */
function checkAllCompleted() {
    if (tasks.length > 0 && tasks.every(task => task.completed)) {
        successMessage.classList.add("show");
        setTimeout(() => {
            successMessage.classList.remove("show");
        }, 3000);
    }
}

/* ==========================================================================
   5. UTILITIES (CLOCK & INTERFACE THEME ENGINE)
   ========================================================================== */
/* Digital Clock Chronology Sync */
function updateClock() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");
    const seconds = String(now.getSeconds()).padStart(2, "0");

    clock.textContent = `${hours}:${minutes}:${seconds}`;
}
setInterval(updateClock, 1000);
updateClock();

/* Light / Dark Mode Interface Toggle */
themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("light");
    themeBtn.textContent = document.body.classList.contains("light") ? "⏾" : "☀";
});

/* ==========================================================================
   6. RUN INITIAL RUNTIME BOOTSTAGE
   ========================================================================== */
renderTasks();

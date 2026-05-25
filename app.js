const options = {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
}; 

const today = new Date().toLocaleDateString('en-US',options);

document.getElementById('display-date').innerHTML = today;

const form = document.getElementById('todo-form');

const input = document.getElementById('todo-input');

const prioritySelect = document.getElementById('priority-select');

const list = document.getElementById('todo-list');

const counter = document.getElementById('task-counter');

const clearBtn = document.getElementById('clear-completed');

const progressPercent = document.getElementById('progress-percent');
const progressFill = document.getElementById('progress-fill');

const themeToggle = document.getElementById('theme-toggle');

const filterButtons = document.querySelectorAll(".filter-buttons button");
let currentFilter = "all";

const searchInput = document.getElementById("search-input");

const dueDateInput = document.getElementById("due-date");


// Charger les taches sauvegardees
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

// save tasks 
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

//localStorage.clear();

//displayTasks();

searchInput.addEventListener("input", () => {
    displayTasks();
});

// Afficher les taches 
function displayTasks() {
    list.innerHTML = "";

    if (tasks.length === 0) {

    list.innerHTML = `
        <div class="empty-icon">
            <i class="fa-regular fa-clipboard"></i>
        </div>

        <p>No tasks yet!</p>
    `;

    counter.textContent = "0 tasks remaining";

    return;
    }
        const searchText = searchInput.value.toLowerCase();

        const filteredTasks = tasks.filter(task => {

        const matchesSearch =
            task.text.toLowerCase().includes(searchText);

    if (!matchesSearch) {
        return false;
    }

    if (currentFilter === "active") {
        return !task.completed;
    }

    if (currentFilter === "completed") {
        return task.completed;
    }

    return true;
});

filteredTasks.forEach((task) => {

    const index = tasks.indexOf(task);

    const li = document.createElement("li");
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const isOverdue =
        task.dueDate &&
        new Date(task.dueDate + "T00:00:00") < today &&
        !task.completed;
    if (task.priority === "high") {
    
            li.style.backgroundColor = "#ffe5e5";
        }

        else if (task.priority === "medium") {
            li.style.backgroundColor = "#fff4d6";
        }

        else {
            li.style.backgroundColor = "#e8f7ed";
        }

        if (isOverdue) {
            li.style.backgroundColor = "#ffcccc";
        }

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        checkbox.onchange = () => {
            task.completed = checkbox.checked;
            saveTasks();
            displayTasks();
        };

        li.appendChild(checkbox);

        const span = document.createElement("span");
        span.textContent = task.text;

        if (task.completed) {
            span.style.textDecoration = "line-through";
        }

        li.appendChild(span);

        if (isOverdue) {
            const overdueBadge = 
                document.createElement("small");
            overdueBadge.textContent = "Overdue";
            overdueBadge.classList.add("overdue-badge");
            li.appendChild(overdueBadge);
        }

        if (task.dueDate) {
            const dueDate = document.createElement("small");
            dueDate.textContent = `Due: ${task.dueDate}`;
            dueDate.classList.add("due-date");
            li.appendChild(dueDate);
        }

        const editBtn = document.createElement("button");
        editBtn.innerHTML = '<i class="fa-regular fa-pen-to-square"></i>';

        editBtn.onclick = () => {

    const editInput = document.createElement("input");
    editInput.type = "text";
    editInput.value = task.text;
    editInput.classList.add("edit-input");

    li.replaceChild(editInput, span);
    editInput.focus();

    editInput.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
            const newText = editInput.value.trim();

            if (newText === "") return;

            task.text = newText;
            saveTasks();
            displayTasks();
        }
    });

    editInput.addEventListener("blur", () => {
        const newText = editInput.value.trim();

        if (newText !== "") {
            task.text = newText;
        }

        saveTasks();
        displayTasks();
    });
};

        const deleteBtn = document.createElement("button");
            deleteBtn.innerHTML =
            '<i class="fa-regular fa-trash-can"></i>';
            deleteBtn.onclick = () => {
            tasks.splice(index, 1);
            saveTasks();
            displayTasks();
            };

        const actions = document.createElement("div");
            actions.classList.add("task-actions");
            actions.appendChild(editBtn);
            actions.appendChild(deleteBtn);

            li.appendChild(actions);
            list.appendChild(li);
            });

    // update task counter
    const completedTasks =
        tasks.filter(task => task.completed).length;
        counter.textContent = 
        `${tasks.length - completedTasks} tasks remaining`;

    // update progress bar
    const percent = 
        tasks.length === 0
        ? 0
        : Math.round((completedTasks / tasks.length) * 100);
    progressPercent.textContent = `${percent}%`;
    progressFill.style.width = `${percent}%`;
}
// Ajouter une tache
form.addEventListener("submit", function(event) {
    event.preventDefault();
    const taskText = input.value.trim();
    if (taskText === "") return;
    tasks.push({
        text: taskText,
        completed: false,
        priority: prioritySelect.value,
        dueDate: dueDateInput.value
    });
    saveTasks();
    displayTasks();
    input.value = "";
    dueDateInput.value = "";

    
});

const savedTheme = localStorage.getItem("theme")

if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    themeToggle.textContent = "☀️";
}

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        localStorage.setItem("theme", "dark");
        themeToggle.textContent = "☀️";
    } else {
        localStorage.setItem("theme", "light");
        themeToggle.textContent = "🌙";
    }
});    
// afficher les taches au chargement 

// delete completed tasks
        clearBtn.addEventListener("click", () => {
            tasks = tasks.filter(task => !task.completed);
            saveTasks();
            displayTasks();
        });

        filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        currentFilter = button.dataset.filter;

        filterButtons.forEach(btn => {
            btn.classList.remove("active-filter");
        });

        button.classList.add("active-filter");

        displayTasks();
    });
});
displayTasks();
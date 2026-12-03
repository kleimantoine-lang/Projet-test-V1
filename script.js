
// =====================================
// 1. RÉCUPÉRER LES ÉLÉMENTS HTML
// =====================================

const input = document.getElementById("task-input");
const button = document.getElementById("add-task");
const taskList = document.getElementById("task-list");

const goalInput = document.getElementById("goal-input");
const goalDate = document.getElementById("goal-date");
const goalButton = document.getElementById("add-goal");
const goalList = document.getElementById("goal-list");

const totalGoalsElement = document.getElementById("total-goals");
const completedGoalsElement = document.getElementById("completed-goals");
const averageProgressElement = document.getElementById("average-progress");
const remainingTasksElement = document.getElementById("remaining-tasks");


// =====================================
// 2. RÉCUPÉRER LES DONNÉES SAUVEGARDÉES
// =====================================

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let goals = JSON.parse(localStorage.getItem("goals")) || [];


// =====================================
// 3. AFFICHER LES TÂCHES
// =====================================

function displayTasks() {
    taskList.innerHTML = "";

    if (tasks.length === 0) {
        taskList.innerHTML = '<li class="empty-message">Aucune tâche pour le moment.</li>';
    }

    tasks.forEach(function(task, index) {
        const newTask = document.createElement("li");

        const taskText = document.createElement("span");
        taskText.textContent = task;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Supprimer";
        deleteButton.classList.add("delete-button");

        deleteButton.addEventListener("click", function() {
            tasks.splice(index, 1);
            localStorage.setItem("tasks", JSON.stringify(tasks));
            displayTasks();
        });

        const taskActions = document.createElement("div");
        taskActions.classList.add("task-actions");
        taskActions.appendChild(deleteButton);

        newTask.appendChild(taskText);
        newTask.appendChild(taskActions);

        taskList.appendChild(newTask);
    });

    updateStatistics();
    function updateStatistics() {
    const totalGoals = goals.length;

    const completedGoals = goals.filter(function(goal) {
        return goal.progress === 100;
    }).length;

    const averageProgress = totalGoals === 0
        ? 0
        : Math.round(
            goals.reduce(function(total, goal) {
                return total + goal.progress;
            }, 0) / totalGoals
        );

    totalGoalsElement.textContent = totalGoals;
    completedGoalsElement.textContent = completedGoals;
    averageProgressElement.textContent = averageProgress + "%";
    remainingTasksElement.textContent = tasks.length;
}
}


// =====================================
// 4. AFFICHER LES OBJECTIFS
// =====================================

function displayGoals() {
    goalList.innerHTML = "";

    // Trier les objectifs par date limite
    goals.sort(function(a, b) {
        return new Date(a.date) - new Date(b.date);
    });

    if (goals.length === 0) {
        goalList.innerHTML = '<li class="empty-message">Aucun objectif pour le moment.</li>';
    }

    goals.forEach(function(goal, index) {
        const newGoal = document.createElement("li");

        if (goal.progress === 100) {
            newGoal.classList.add("goal-completed");
        }

        const title = document.createElement("div");
        title.classList.add("goal-title");
        title.textContent = goal.name;

        const date = document.createElement("p");
        date.classList.add("goal-date");
        date.textContent = "Date limite : " + goal.date;

        const progressText = document.createElement("p");
        progressText.classList.add("progress-text");
        progressText.textContent = "Progression : " + goal.progress + "%";

        const progressBar = document.createElement("div");
        progressBar.classList.add("progress-bar");

        const progressFill = document.createElement("div");
        progressFill.classList.add("progress-fill");
        progressFill.style.width = goal.progress + "%";

        progressBar.appendChild(progressFill);

        const progressButton = document.createElement("button");
        progressButton.textContent = goal.progress === 100
            ? "Objectif terminé 🎉"
            : "Augmenter de 10 %";

        if (goal.progress === 100) {
            progressButton.classList.add("completed-button");
        }

        progressButton.disabled = goal.progress === 100;

        progressButton.addEventListener("click", function() {
            goal.progress = Math.min(goal.progress + 10, 100);

            localStorage.setItem("goals", JSON.stringify(goals));
            displayGoals();
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Supprimer";
        deleteButton.classList.add("delete-button");

        deleteButton.addEventListener("click", function() {
            goals.splice(index, 1);

            localStorage.setItem("goals", JSON.stringify(goals));
            displayGoals();
        });

        const actions = document.createElement("div");
        actions.classList.add("goal-actions");
        actions.appendChild(progressButton);
        actions.appendChild(deleteButton);

        newGoal.appendChild(title);
        newGoal.appendChild(date);
        newGoal.appendChild(progressText);
        newGoal.appendChild(progressBar);
        newGoal.appendChild(actions);

        goalList.appendChild(newGoal);
    });

    localStorage.setItem("goals", JSON.stringify(goals));
    updateStatistics();
}


// =====================================
// 5. AJOUTER UN OBJECTIF
// =====================================

goalButton.addEventListener("click", function() {
    const goalName = goalInput.value.trim();
    const goalDeadline = goalDate.value;

    if (goalName === "" || goalDeadline === "") {
        alert("Merci de renseigner le nom et la date de ton objectif.");
        return;
    }

    const newGoal = {
        name: goalName,
        date: goalDeadline,
        progress: 0
    };

    goals.push(newGoal);

    localStorage.setItem("goals", JSON.stringify(goals));

    goalInput.value = "";
    goalDate.value = "";

    displayGoals();
});


// =====================================
// 6. AJOUTER UNE TÂCHE
// =====================================

button.addEventListener("click", function() {
    const taskText = input.value.trim();

    if (taskText === "") {
        alert("Écris une tâche avant de l'ajouter.");
        return;
    }

    tasks.push(taskText);

    localStorage.setItem("tasks", JSON.stringify(tasks));

    input.value = "";

    displayTasks();
});


// =====================================
// 7. CALCULER LES STATISTIQUES
// =====================================

function updateStatistics() {
    const totalGoals = goals.length;

    const completedGoals = goals.filter(function(goal) {
        return goal.progress === 100;
    }).length;

    const averageProgress = totalGoals === 0
        ? 0
        : Math.round(
            goals.reduce(function(total, goal) {
                return total + goal.progress;
            }, 0) / totalGoals
        );

    totalGoalsElement.textContent = totalGoals;
    completedGoalsElement.textContent = completedGoals;
    averageProgressElement.textContent = averageProgress + "%";
    remainingTasksElement.textContent = tasks.length;
}


// =====================================
// 8. GÉRER LA NAVIGATION
// =====================================

const navLinks = document.querySelectorAll("nav ul li a");

function updateActiveLink() {
    navLinks.forEach(function(link) {
        link.classList.remove("active");

        if (link.getAttribute("href") === window.location.hash) {
            link.classList.add("active");
        }
    });
}

navLinks.forEach(function(link) {
    link.addEventListener("click", function() {
        navLinks.forEach(function(otherLink) {
            otherLink.classList.remove("active");
        });

        link.classList.add("active");
    });
});

window.addEventListener("hashchange", updateActiveLink);


// =====================================
// 9. LANCER L'APPLICATION
// =====================================

if (window.location.hash === "") {
    window.location.hash = "#dashboard";
}

displayTasks();
displayGoals();
updateActiveLink();


const input = document.getElementById("task-input");
const button = document.getElementById("add-task");
const taskList = document.getElementById("task-list");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Fonction qui affiche toutes les tâches
function displayTasks() {
    taskList.innerHTML = "";

    tasks.forEach(function(task, index) {
        const newTask = document.createElement("li");

        const taskTextElement = document.createElement("span");
        taskTextElement.textContent = task;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Supprimer";

        deleteButton.addEventListener("click", function() {
            tasks.splice(index, 1);

            localStorage.setItem("tasks", JSON.stringify(tasks));

            displayTasks();
        });

        newTask.appendChild(taskTextElement);
        newTask.appendChild(deleteButton);

        taskList.appendChild(newTask);
    });
}

// Afficher les tâches au démarrage
displayTasks();

// Ajouter une nouvelle tâche
button.addEventListener("click", function() {
    const taskText = input.value.trim();

    if (taskText !== "") {
        tasks.push(taskText);

        localStorage.setItem("tasks", JSON.stringify(tasks));

        displayTasks();

        input.value = "";
    }
});

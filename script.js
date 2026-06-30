const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

loadTasks();
updateProgress();

function addTask() {

    if (taskInput.value.trim() === "") {

        taskInput.classList.add("shake");

        setTimeout(() => {
            taskInput.classList.remove("shake");
        }, 400);

        return;
    }

    const li = document.createElement("li");

    li.innerHTML = `
        <div class="task">
            <div class="check"></div>
            <span>${taskInput.value}</span>
        </div>

        <span class="delete">🗑️</span>
    `;

    taskList.appendChild(li);

    saveTasks();
    updateProgress();

    taskInput.value = "";

}

taskList.addEventListener("click", function(e){

    if(e.target.classList.contains("delete")){

        e.target.parentElement.remove();

        saveTasks();
        updateProgress();

    }

    else if(e.target.classList.contains("check")){

        e.target.classList.toggle("done");

        e.target.closest("li").classList.toggle("completed");

        saveTasks();
        updateProgress();
        const tasks = document.querySelectorAll("#taskList li");
const completed = document.querySelectorAll("#taskList li.completed");

if (
    tasks.length > 0 &&
    completed.length === tasks.length &&
    e.target.classList.contains("done")
) {
    celebrate();
}

    }

});

function saveTasks(){

    localStorage.setItem("tasks", taskList.innerHTML);

}

function loadTasks(){

    taskList.innerHTML = localStorage.getItem("tasks") || "";

}

taskInput.addEventListener("keydown", function(event){

    if(event.key === "Enter"){

        addTask();

    }

});

function updateProgress(){

    const tasks = document.querySelectorAll("#taskList li");

    const completed = document.querySelectorAll("#taskList li.completed");

    document.getElementById("progressText").textContent =
    `${completed.length} / ${tasks.length}`;

    const percent =
    tasks.length === 0
    ? 0
    : (completed.length / tasks.length) * 100;

    document.getElementById("progressBar").style.width =
    percent + "%";
    
    if (tasks.length > 0 && completed.length === tasks.length) {
    celebrate();
}

}

function celebrate() {

    confetti({
        particleCount: 150,
        spread: 100,
        origin: { y: 0.6 }
    });

}
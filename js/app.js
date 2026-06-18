// JavaScript source code

let tasks = [];

let currentFilter = "all";

const pageTitle = document.getElementById("title");

pageTitle.textContent = "Task Tracker Ready";

const taskInput = document.getElementById("taskInput");

const addTaskButton = document.getElementById("addTaskButton");

const taskList = document.getElementById("taskList");

const showAll =
    document.getElementById("showAll");

const showCompleted =
    document.getElementById("showCompleted");

const showActive =
    document.getElementById("showActive");

const taskCount =
    document.getElementById("taskCount");

addTaskButton.addEventListener("click", () => {

    if (taskInput.value.trim() === "") {
        return;
    }

    const task = {
        id: Date.now(),
        title: taskInput.value.trim(),
        completed: false
    };

    tasks.push(task);

    renderCount();
    renderTasks();

    taskInput.value = "";

});

const renderCount = () => {

    const completedCount =
        tasks.filter(t => t.completed).length;

    const activeCount =
        tasks.filter(t => !t.completed).length;

    const totalCount =
        tasks.length;

    taskCount.innerHTML = `
        Total: ${totalCount}
        <br>
        Active: ${activeCount}
        <br>
        Completed: ${completedCount}
    `;

};

const renderTasks = () => {

    taskList.innerHTML = "";

    let visibleTasks = tasks;

    if (currentFilter === "completed") {

        visibleTasks =
            tasks.filter(t => t.completed);

    }

    if (currentFilter === "active") {

        visibleTasks =
            tasks.filter(t => !t.completed);

    }

    visibleTasks.forEach(task => {

        const li = document.createElement("li");

        li.innerHTML = `
            <input
                type="checkbox"
                data-id="${task.id}"
                ${task.completed ? "checked" : ""}
            />

            ${task.title}

            <button data-id="${task.id}">
                Delete
            </button>
        `;

        li.style.textDecoration =
            task.completed
                ? "line-through"
                : "none";

        taskList.appendChild(li);

    });

};

renderCount();
renderTasks();

taskList.addEventListener("click", event => {

    if (event.target.tagName === "BUTTON") {

        const taskId =
            Number(event.target.dataset.id);

        tasks =
            tasks.filter(t => t.id !== taskId);

        renderCount();
        renderTasks();

    }

    if (event.target.tagName === "INPUT") {

        const taskId =
            Number(event.target.dataset.id);

        const task =
            tasks.find(t => t.id === taskId);

        task.completed =
            !task.completed;

        renderCount();
        renderTasks();

    }

});

showAll.addEventListener("click", () => {

    currentFilter = "all";

    renderCount();
    renderTasks();

});

showCompleted.addEventListener("click", () => {

    currentFilter = "completed";

    renderCount();
    renderTasks();

});

showActive.addEventListener("click", () => {

    currentFilter = "active";

    renderCount();
    renderTasks();

});



// tasks.push({
//     id: 1,
//     title: "Learn JavaScript"
// });

// tasks.push({
//     id: 2,
//     title: "Build Task Tracker"
// });

// tasks.push({
//     id: 3,
//     title: "Get New Job"
// });

// debugger;

// tasks.forEach(task => {
//     console.log(task.title);
// });
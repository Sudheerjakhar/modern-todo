// Task containers (ToDo, Progress, Done)
const todoContainer = document.querySelector('.todo.task-container');
const progressContainer = document.querySelector('.progress.task-container');
const doneContainer = document.querySelector('.done.task-container');
const taskContainers = document.querySelectorAll('.task-container');


// Task contents
const todoContent = document.querySelector('.todo .task-content');
const progressContent = document.querySelector('.progress .task-content');
const doneContent = document.querySelector('.done .task-content');
const taskContents = document.querySelectorAll('.task-content');

//Count in each container
const todoCountElement = document.querySelector('.todo-count');
const progressCountElement = document.querySelector('.progress-count');
const doneCountElement = document.querySelector('.done-count');



// tasks
const tasks = document.querySelectorAll('.task');
let addTaskBtn = document.querySelector(".add-task-btn")


// Delete buttons
const allDeleteBtns = document.querySelectorAll('.task button');

// Main container
const main = document.querySelector('main');

// Extra variables
let dragElement = null

//modal related variables
let modal = document.querySelector(".modal")
let newTaskBtn = document.querySelector(".modal-task-btn")
let input = document.querySelector("#name")
let desc = document.querySelector("#description")
let modalCloseBtn = document.querySelector(".modal-close-btn")

// local storage related code

function saveTaskToLocalStorage(){
    const AllTasks = []

    // TODO k sare task
    let todoTasks = todoContent.querySelectorAll(".task")
    todoTasks.forEach((task=>{
        AllTasks.push({
            name: task.querySelector("h1").textContent,
            description: task.querySelector("h4").textContent,
            status : "todo"
        })
    }))

    // progress k sare task
    let progressTasks = progressContent.querySelectorAll(".task")
    progressTasks.forEach((task)=>{
        AllTasks.push({
            name: task.querySelector("h1").textContent,
            description: task.querySelector("h4").textContent,
            status:"progress"
        })
    })

    //Done k sare task
     let doneTasks = doneContent.querySelectorAll(".task")
    doneTasks.forEach((task)=>{
        AllTasks.push({
            name: task.querySelector("h1").textContent,
            description: task.querySelector("h4").textContent,
            status:"done"
        })
    })

    localStorage.setItem("tasks" , JSON.stringify(AllTasks))
}


function getTaskFromLocalStoarge(){
    let savedTasks = localStorage.getItem('tasks')
    
    if(!savedTasks){
        console.log("Tere is no task Saved")
        return;
    }

    const tasks = JSON.parse(savedTasks)

    tasks.forEach(taskData => {
        createTaskElement(taskData.name, taskData.description, taskData.status);
    });

    updatetaskCount()
}

function createTaskElement(name, description, status){
    const div = document.createElement("div")
    div.setAttribute("draggable", "true")
    div.classList.add("task")

    div.innerHTML = `
    
    <h1>${name}</h1>
    <h4>${description}</h4>
    <button class="delete-btn">Delete</button>         
    `

    if(status == "todo"){
        todoContent.appendChild(div)
    }else if(status == "progress"){
        progressContent.appendChild(div)
    }else if(status == "done"){
        doneContent.appendChild(div)
    }

    const deleteBtn = div.querySelector('.delete-btn');
    deleteBtn.addEventListener('click', function() {
        div.remove();
        saveTaskToLocalStorage(); // Save after deleting
    });

    div.addEventListener("drag", function(e){
        e.preventDefault()
        dragElement = div;
    })

    updatetaskCount()
}


function updatetaskCount(){
    const todoCount = todoContent.querySelectorAll(".task").length;
    const progressCount = progressContent.querySelectorAll(".task").length;
    const doneCount = doneContent.querySelectorAll(".task").length;

    if(todoCountElement) todoCountElement.textContent = todoCount;
    if(progressCountElement) progressCountElement.textContent = progressCount;
    if(doneCountElement) doneCountElement.textContent = doneCount;

}

tasks.forEach((task) => {
    task.addEventListener("drag", function (e) {
        e.preventDefault()
        dragElement = task
    })

})


taskContainers.forEach((column) => {
    column.addEventListener("dragover", function (e) {
        e.preventDefault()
        column.classList.add("active")
    })
    column.addEventListener("dragleave", function (e) {
        e.preventDefault()
        column.classList.remove("active")
    })

    column.addEventListener("drop", function (e) {
    e.preventDefault();
    column.classList.remove("active");

    if (dragElement) {
        const content = column.querySelector('.task-content');
        content.appendChild(dragElement);
        
        // Save to localStorage after moving task
        saveTaskToLocalStorage();
        updatetaskCount()
    }

});

})


//modal related code

addTaskBtn.addEventListener("click", function () {
    main.style.display = "none"
    modal.classList.add("active")
})

newTaskBtn.addEventListener("click", function () {
    const newInput = input.value.trim()
    const newdesc = desc.value.trim()
    console.log(newInput, newdesc)

    if(!newInput){
        alert("please enter an input")
    }

    createTaskElement(newInput, newdesc, 'todo')

    saveTaskToLocalStorage();

    main.style.display = "block"
    modal.classList.remove("active")

    input.value = ''
    desc.value = ''

})

modalCloseBtn.addEventListener("click", function(){
    main.style.display = "initial"
    modal.classList.remove("active")
})

// Load tasks when page opens
window.addEventListener('DOMContentLoaded', function() {
    getTaskFromLocalStoarge();
});

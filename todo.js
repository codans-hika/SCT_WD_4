const taskInput = document.getElementById("taskInput");
const taskDate = document.getElementById("taskDate");
const taskPriority = document.getElementById("taskPriority");
const taskList = document.getElementById("taskList");

const searchTask = document.getElementById("searchTask");
const filterTask = document.getElementById("filterTask");
const taskCount = document.getElementById("taskCount");

const progress = document.getElementById("progress");
const toast = document.getElementById("toast");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function save() {
localStorage.setItem("tasks", JSON.stringify(tasks));
}

function showToast(msg){
toast.textContent = msg;
toast.classList.add("show");

setTimeout(()=>{
toast.classList.remove("show");
},2000);
}

function updateProgress(){
if(tasks.length===0){
progress.style.width="0%";
return;
}

const done = tasks.filter(t=>t.completed).length;
const percent = Math.round((done/tasks.length)*100);
progress.style.width = percent+"%";
}

function render(){

taskList.innerHTML="";

let filtered = [...tasks];

const search = searchTask.value.toLowerCase();
if(filterTask.value==="completed"){
filtered = filtered.filter(t=>t.completed);
}

if(filterTask.value==="pending"){
filtered = filtered.filter(t=>!t.completed);
}

taskCount.textContent = `Total Tasks: ${tasks.length}`;

filtered.forEach((task,index)=>{

const card = document.createElement("div");
card.className = "task-card " + (task.completed?"completed":"");

card.innerHTML = `
<h3>${task.title}</h3>

<div class="task-info">
<span>${task.priority}</span>
<span>${task.date || "No date"}</span>
</div>

<div class="actions">
<button class="complete">✔</button>
<button class="edit">✏</button>
<button class="delete">🗑</button>
</div>
`;

card.querySelector(".complete").onclick=()=>{
task.completed=!task.completed;
save();
render();
showToast("Updated");
};

card.querySelector(".delete").onclick=()=>{
tasks.splice(index,1);
save();
render();
showToast("Deleted");
};

card.querySelector(".edit").onclick=()=>{
const newTitle = prompt("Edit Task",task.title);
if(newTitle){
task.title=newTitle;
save();
render();
}
};

taskList.appendChild(card);

});

updateProgress();
}

function addTask(){

const title = taskInput.value.trim();

if(!title){
alert("Enter task");
return;
}

tasks.push({
title,
date:taskDate.value,
priority:taskPriority.value,
completed:false
});

save();
render();

taskInput.value="";
taskDate.value="";
}

document.getElementById("addTask").onclick = addTask;

searchTask.oninput = render;
filterTask.onchange = render;

render();
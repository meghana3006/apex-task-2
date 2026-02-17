const form = document.getElementById("taskForm");
const list = document.getElementById("taskList");

form.addEventListener("submit",function(e){
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let task = document.getElementById("taskInput").value.trim();

    let valid = true;

    /* CLEAR ERRORS */
    document.querySelectorAll(".error").forEach(e=>e.innerText="");

    /* NAME */
    if(name===""){
        document.getElementById("nameError").innerText="Name required";
        valid=false;
    }

    /* EMAIL */
    let emailPattern=/^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if(email===""){
        document.getElementById("emailError").innerText="Email required";
        valid=false;
    }
    else if(!email.match(emailPattern)){
        document.getElementById("emailError").innerText="Invalid email";
        valid=false;
    }

    /* TASK */
    if(task===""){
        document.getElementById("taskError").innerText="Task required";
        valid=false;
    }

    if(!valid) return;

    addTask(task);
    form.reset();
});

/* ADD TASK */
function addTask(text){

    let div=document.createElement("div");
    div.className="task";

    let span=document.createElement("span");
    span.innerText=text;

    /* COMPLETE BUTTON */
    let complete=document.createElement("button");
    complete.innerText="✔";
    complete.style.background="#00b894";

    complete.onclick=()=>{
        span.classList.toggle("completed");
    }

    /* DELETE BUTTON */
    let del=document.createElement("button");
    del.innerText="Delete";

    del.onclick=()=>{
        div.remove();
    }

    div.appendChild(span);
    div.appendChild(complete);
    div.appendChild(del);

    list.appendChild(div);
}

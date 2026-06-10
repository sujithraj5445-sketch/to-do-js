const addTaskBtn = document.getElementById("addTaskBtn")
const taskInput = document.getElementById("taskInput")
const taskList = document.getElementById("taskList")

addTaskBtn.addEventListener("click", () => {
    const taskText = taskInput.value.trim()

    if (taskText === "") {
        alert("Please enter a task");
        return;
    }


    // create li

    const li = document.createElement("li")
    const span = document.createElement("span")
    span.textContent = taskText;



    // create toggle button
    const toggleBtn = document.createElement("button")
    toggleBtn.textContent = "Completed"
    toggleBtn.className="btn btn-success"

    toggleBtn.addEventListener("click", () => {
        span.classList.toggle("Completed")
    })

//   edit button
    const editBtn = document.createElement("button")
    editBtn.textContent = "Edit"
    editBtn.className = "btn btn-warning"

    editBtn.addEventListener("click", () => {
        let updatedTask = prompt(
            "Edit Task",
            span.textContent
        );

        if (updatedTask !== null &&
            updatedTask.trim() !== "") {
            span.textContent = updatedTask;
        }

    })

// delete buttton
    const deleteBtn = document.createElement("button")
    deleteBtn.textContent = "Delete"
    deleteBtn.className ="btn btn-danger  me-4"

    deleteBtn.addEventListener("click", () => {
        li.remove();
    })

    const btnGroup = document.createElement("div");
    btnGroup.className=" d-flex gap-3"
    li.className = "list-group-item d-flex align-items-center justify-content-between";




    li.appendChild(span)
    li.appendChild(btnGroup)


    btnGroup.appendChild(toggleBtn);
    btnGroup.appendChild(editBtn);
    btnGroup.appendChild(deleteBtn);

    taskList.appendChild(li)

    taskInput.value = ""

})
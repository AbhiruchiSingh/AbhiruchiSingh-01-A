function addTask() {
    let input = document.getElementById("taskInput");
    let task = input.value.trim();
    
    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    let li = document.createElement("li");
    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    let span = document.createElement("span");
    span.textContent = task;
    span.className = "task";
    
    checkbox.addEventListener("change", function() {
        span.classList.toggle("completed", checkbox.checked);
    });
    let upButton = document.createElement("button");
    upButton.textContent = "↑";
    upButton.onclick = function() {
        if (li.previousElementSibling) {
            li.parentNode.insertBefore(
                li, li.previousElementSibling
            );
        }
    };

    let downButton = document.createElement("button");
    downButton.textContent = "↓";
    downButton.onclick = function() {
        if (li.nextElementSibling) {
            li.parentNode.insertBefore(
                li.nextElementSibling, li
            );
        }
    };


    let deleteButton = document.createElement("button");
            
    deleteButton.textContent = "Delete";
    
    deleteButton.onclick = function() {
        li.remove();
    };
            
    li.append(checkbox, span, upButton,downButton, deleteButton);
            
    document.getElementById("taskList").appendChild(li);
    
    input.value = "";
}
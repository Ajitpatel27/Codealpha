document.getElementById("addBtn").addEventListener("click", function() {
    let input = document.getElementById("taskInput");
    let taskText = input.value.trim(); // remove extra spaces
    if (taskText === "") return;

    // Create list item
    let li = document.createElement("li");
    li.innerText = taskText;

    // Toggle completed status
    li.addEventListener("click", function() {
        li.classList.toggle("completed");
    });

    // Delete button
    let delBtn = document.createElement("button");
    delBtn.innerText = "❌";
    delBtn.addEventListener("click", function(event) {
        event.stopPropagation(); // prevent toggle when deleting
        li.remove();
    });

    li.appendChild(delBtn);
    document.getElementById("taskList").appendChild(li);

    input.value = ""; // clear input
});

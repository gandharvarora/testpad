let form = document.getElementById("task-form");
let input = document.getElementById("task-input");
let taskList = document.getElementById("task-list");

// Add Task
form.addEventListener("submit", function(e) {
  e.preventDefault();

  let taskText = input.value;

  let li = document.createElement("li");

  // Task text
  let span = document.createElement("span");
  span.innerText = taskText;

  // Mark complete
  span.addEventListener("click", function() {
    span.classList.toggle("completed");
  });

  // Delete button
  let delBtn = document.createElement("button");
  delBtn.innerText = "❌";

  delBtn.addEventListener("click", function() {
    li.remove();
  });

  li.appendChild(span);
  li.appendChild(delBtn);

  taskList.appendChild(li);

  input.value = "";
});
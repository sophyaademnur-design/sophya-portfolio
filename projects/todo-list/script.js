/* ==========================================================================
   PROJECT 2: SCHEDULE / TO-DO LIST MANAGER - JAVASCRIPT
   Uses entry-level arrays, DOM manipulation, and events
   ========================================================================== */

// Array to hold all our task objects: { text: "...", time: "...", done: false }
const tasks = [];

// Grab HTML elements
const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const timeInput = document.getElementById("time-input");
const taskListEl = document.getElementById("task-list");
const tasksLeftEl = document.getElementById("tasks-left");
const emptyMessageEl = document.getElementById("empty-message");

// Function to redraw the task list and update the remaining counter
function renderTasks() {
  // Clear the current HTML list before rebuilding it
  taskListEl.innerHTML = "";

  // Show or hide the empty message
  if (tasks.length === 0) {
    emptyMessageEl.style.display = "block";
  } else {
    emptyMessageEl.style.display = "none";
  }

  // Loop through every task in our array
  tasks.forEach(function (task, index) {
    const li = document.createElement("li");
    li.className = "task-item";
    if (task.done) {
      li.classList.add("done");
    }

    // Left side: checkbox + task text + optional time
    const label = document.createElement("label");
    label.className = "task-left";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "task-checkbox";
    checkbox.checked = task.done;

    // Toggle done status when checkbox changes
    checkbox.addEventListener("change", function () {
      tasks[index].done = checkbox.checked;
      renderTasks();
    });

    const detailsDiv = document.createElement("div");
    detailsDiv.className = "task-details";

    const textSpan = document.createElement("span");
    textSpan.className = "task-text";
    textSpan.textContent = task.text;
    detailsDiv.appendChild(textSpan);

    // If the user picked a time, show a cute time badge
    if (task.time !== "") {
      const timeSpan = document.createElement("span");
      timeSpan.className = "task-time";
      timeSpan.textContent = "🕒 " + task.time;
      detailsDiv.appendChild(timeSpan);
    }

    label.appendChild(checkbox);
    label.appendChild(detailsDiv);

    // Right side: delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "Delete";
    deleteBtn.setAttribute("aria-label", "Delete task: " + task.text);

    deleteBtn.addEventListener("click", function () {
      // Remove 1 item at this index from the array
      tasks.splice(index, 1);
      renderTasks();
    });

    li.appendChild(label);
    li.appendChild(deleteBtn);
    taskListEl.appendChild(li);
  });

  // Count how many tasks are NOT done yet
  let remainingCount = 0;
  for (let i = 0; i < tasks.length; i++) {
    if (!tasks[i].done) {
      remainingCount = remainingCount + 1;
    }
  }

  // Update the text (singular "task" vs plural "tasks")
  if (remainingCount === 1) {
    tasksLeftEl.textContent = "1 task left 💖";
  } else {
    tasksLeftEl.textContent = remainingCount + " tasks left 💖";
  }
}

// Listen for form submission to add a new task
taskForm.addEventListener("submit", function (event) {
  event.preventDefault(); // Stop the page from refreshing

  const text = taskInput.value.trim();
  const time = timeInput.value;

  if (text === "") {
    return;
  }

  // Add new task object to the array
  tasks.push({
    text: text,
    time: time,
    done: false
  });

  // Clear inputs and focus back on task box
  taskInput.value = "";
  timeInput.value = "";
  taskInput.focus();

  renderTasks();
});

// Initial render when page opens
renderTasks();

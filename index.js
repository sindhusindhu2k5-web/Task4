const taskInput = document.getElementById('taskInput');
const dueDate = document.getElementById('dueDate');
const dueTime = document.getElementById('dueTime');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');
const resetBtn = document.getElementById('resetBtn');
const filterButtons = document.querySelectorAll('.filter-btn');
const dateTimeDisplay = document.getElementById('dateTime');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
let filter = 'all';

// ---------- LIVE CLOCK ----------
function updateDateTime() {
  const now = new Date();
  const dateStr = now.toLocaleDateString(undefined, {
    weekday: 'long', year: 'numeric', month: 'short', day: 'numeric'
  });
  const timeStr = now.toLocaleTimeString();
  dateTimeDisplay.textContent = `${dateStr} | ${timeStr}`;
}
setInterval(updateDateTime, 1000);
updateDateTime();

// ---------- RENDER ----------
function renderTasks() {
  taskList.innerHTML = '';
  let filtered = tasks.filter(t =>
    filter === 'active' ? !t.completed :
    filter === 'completed' ? t.completed : true
  );

  filtered.forEach((task, index) => {
    const li = document.createElement('li');
    li.className = task.completed ? 'completed' : '';
    li.innerHTML = `
      <div class="task-top">
        <span>${task.text}</span>
        <div class="actions">
          <button onclick="toggleComplete(${index})">✔</button>
          <button onclick="editTask(${index})">✏</button>
          <button onclick="deleteTask(${index})">🗑</button>
        </div>
      </div>
      <div class="due-time">📅 ${task.dueDate || 'No date'} | ⏰ ${task.dueTime || 'No time'}</div>
      <div class="task-time">Created: ${task.created}</div>
    `;
    taskList.appendChild(li);
  });

  localStorage.setItem('tasks', JSON.stringify(tasks));
}

// ---------- ADD ----------
addTaskBtn.addEventListener('click', () => {
  const text = taskInput.value.trim();
  const dDate = dueDate.value;
  const dTime = dueTime.value;
  if (text !== '') {
    const now = new Date();
    const created = now.toLocaleString();
    tasks.push({
      text,
      completed: false,
      created,
      dueDate: dDate || null,
      dueTime: dTime || null
    });
    taskInput.value = '';
    dueDate.value = '';
    dueTime.value = '';
    renderTasks();
  }
});

// ---------- COMPLETE ----------
function toggleComplete(index) {
  tasks[index].completed = !tasks[index].completed;
  renderTasks();
}

// ---------- EDIT ----------
function editTask(index) {
  const newText = prompt('Edit task:', tasks[index].text);
  if (newText !== null && newText.trim() !== '') {
    tasks[index].text = newText.trim();
    renderTasks();
  }
}

// ---------- DELETE ----------
function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}

// ---------- FILTER ----------
filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    filter = btn.dataset.filter;
    renderTasks();
  });
});

// ---------- RESET ----------
resetBtn.addEventListener('click', () => {
  if (confirm('Do you want to delete all tasks?')) {
    tasks = [];
    renderTasks();
  }
});

renderTasks();

document.addEventListener('DOMContentLoaded', () => {
  const plannerTab = document.getElementById('planner');

  plannerTab.innerHTML = `
    <div class="container">
      <h3 class="mb-3">Daily Planner</h3>

      <form id="taskForm" class="row g-3 mb-4">
        <div class="col-md-4">
          <label for="taskTitle" class="form-label">Task Title <span class="text-danger">*</span></label>
          <input type="text" class="form-control" id="taskTitle" required />
        </div>
        <div class="col-md-4">
          <label for="taskDate" class="form-label">Date <span class="text-danger">*</span></label>
          <input type="date" class="form-control" id="taskDate" required />
        </div>
        <div class="col-md-4">
          <label for="taskStatus" class="form-label">Status</label>
          <select class="form-select" id="taskStatus">
            <option value="Pending" selected>Pending</option>
            <option value="Completed">Completed</option>
          </select>
        </div>
        <div class="col-12">
          <label for="taskDesc" class="form-label">Description</label>
          <textarea class="form-control" id="taskDesc" rows="2"></textarea>
        </div>
        <div class="col-12">
          <button type="submit" class="btn btn-primary" id="submitTaskBtn">Add Task</button>
          <button type="button" class="btn btn-secondary ms-2" id="cancelTaskEditBtn" style="display:none;">Cancel</button>
        </div>
      </form>

      <div class="mb-3 d-flex justify-content-between align-items-center">
        <h4>Tasks</h4>
        <select id="taskFilter" class="form-select w-auto">
          <option value="all" selected>All Tasks</option>
          <option value="Pending">Pending</option>
          <option value="Completed">Completed</option>
        </select>
      </div>

      <div class="table-responsive">
        <table class="table table-bordered table-striped">
          <thead class="table-dark">
            <tr>
              <th>Title</th>
              <th>Description</th>
              <th>Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody id="taskList"></tbody>
        </table>
      </div>
    </div>
  `;

  const taskForm = document.getElementById('taskForm');
  const taskList = document.getElementById('taskList');
  const taskFilter = document.getElementById('taskFilter');
  const submitTaskBtn = document.getElementById('submitTaskBtn');
  const cancelTaskEditBtn = document.getElementById('cancelTaskEditBtn');

  let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
  let editTaskId = null;

  function renderTasks() {
    taskList.innerHTML = '';
    const filter = taskFilter.value;

    const filteredTasks = tasks.filter(task => filter === 'all' || task.status === filter);

    if (filteredTasks.length === 0) {
      taskList.innerHTML = `<tr><td colspan="5" class="text-center">No tasks found.</td></tr>`;
      return;
    }

    filteredTasks.forEach(task => {
      const row = document.createElement('tr');

      row.innerHTML = `
        <td>${task.title}</td>
        <td>${task.description || '-'}</td>
        <td>${task.date}</td>
        <td>
          <span class="badge ${task.status === 'Completed' ? 'bg-success' : 'bg-warning text-dark'}" style="cursor:pointer;" title="Click to toggle status" onclick="toggleTaskStatus(${task.id})">
            ${task.status}
          </span>
        </td>
        <td>
          <button class="btn btn-sm btn-warning me-2" onclick="editTask(${task.id})">Edit</button>
          <button class="btn btn-sm btn-danger" onclick="deleteTask(${task.id})">Delete</button>
        </td>
      `;

      taskList.appendChild(row);
    });
  }

  function resetForm() {
    taskForm.reset();
    editTaskId = null;
    submitTaskBtn.textContent = 'Add Task';
    cancelTaskEditBtn.style.display = 'none';
  }

  taskForm.addEventListener('submit', e => {
    e.preventDefault();

    const title = document.getElementById('taskTitle').value.trim();
    const description = document.getElementById('taskDesc').value.trim();
    const date = document.getElementById('taskDate').value;
    const status = document.getElementById('taskStatus').value;

    if (!title || !date) {
      alert('Please fill in the required fields.');
      return;
    }

    if (editTaskId) {
      // update task
      const index = tasks.findIndex(t => t.id === editTaskId);
      if (index !== -1) {
        tasks[index] = { id: editTaskId, title, description, date, status };
      }
      alert('Task updated!');
    } else {
      // add new task
      const newTask = { id: Date.now(), title, description, date, status };
      tasks.push(newTask);
      alert('Task added!');
    }

    localStorage.setItem('tasks', JSON.stringify(tasks));
    renderTasks();
    resetForm();
  });

  cancelTaskEditBtn.addEventListener('click', resetForm);
  taskFilter.addEventListener('change', renderTasks);

  window.deleteTask = function(id) {
    if (editTaskId === id) resetForm();
    tasks = tasks.filter(task => task.id !== id);
    localStorage.setItem('tasks', JSON.stringify(tasks));
    renderTasks();
  };

  window.editTask = function(id) {
    const task = tasks.find(t => t.id === id);
    if (!task) return;

    editTaskId = id;
    document.getElementById('taskTitle').value = task.title;
    document.getElementById('taskDesc').value = task.description;
    document.getElementById('taskDate').value = task.date;
    document.getElementById('taskStatus').value = task.status;

    submitTaskBtn.textContent = 'Update Task';
    cancelTaskEditBtn.style.display = 'inline-block';
  };

  window.toggleTaskStatus = function(id) {
    const index = tasks.findIndex(t => t.id === id);
    if (index !== -1) {
      tasks[index].status = tasks[index].status === 'Pending' ? 'Completed' : 'Pending';
      localStorage.setItem('tasks', JSON.stringify(tasks));
      renderTasks();
    }
  };

  renderTasks();
});

async function loadTasks() {
  try {
    const data = await tasksAPI.getAll();
    const list = document.getElementById('taskList');

    if (!data.data || data.data.length === 0) {
      list.innerHTML = '<p class="empty-msg">No tasks yet. Create one above!</p>';
      return;
    }

    list.innerHTML = data.data.map(task => `
      <div class="task-item" id="task-${task._id}">
        <div class="task-info">
          <h3>${task.title}</h3>
          <p>${task.description || 'No description'}</p>
          <div class="task-meta">
            <span class="badge badge-${task.status === 'in-progress'
              ? 'progress' : task.status}">${task.status}</span>
            <span class="badge badge-${task.priority}">${task.priority}</span>
            ${task.createdBy?.name
              ? `<span class="task-owner">by ${task.createdBy.name}</span>`
              : ''}
          </div>
        </div>
        <div class="task-actions">
          <button class="btn btn-edit"
            onclick="updateTaskStatus('${task._id}', '${task.status}')">
            ✏️ Update
          </button>
          <button class="btn btn-danger"
            onclick="deleteTask('${task._id}')">
            🗑️ Delete
          </button>
        </div>
      </div>
    `).join('');
  } catch (err) {
    console.error('Load tasks error:', err);
  }
}

async function createTask() {
  const title       = document.getElementById('taskTitle').value.trim();
  const description = document.getElementById('taskDesc').value.trim();
  const priority    = document.getElementById('taskPriority').value;
  const status      = document.getElementById('taskStatus').value;

  if (!title) return showMsg('taskMsg', 'Title is required', 'error');

  try {
    const data = await tasksAPI.create({ title, description, priority, status });
    if (data.success) {
      showMsg('taskMsg', '✅ Task created successfully!', 'success');
      document.getElementById('taskTitle').value = '';
      document.getElementById('taskDesc').value  = '';
      loadTasks();
      // auto clear message after 3s
      setTimeout(() => clearMsg('taskMsg'), 3000);
    } else {
      showMsg('taskMsg', data.message, 'error');
    }
  } catch {
    showMsg('taskMsg', 'Server error', 'error');
  }
}

async function updateTaskStatus(id, currentStatus) {
  const statuses = ['pending', 'in-progress', 'completed'];
  const next = statuses[(statuses.indexOf(currentStatus) + 1) % statuses.length];

  const confirmed = confirm(`Change status to "${next}"?`);
  if (!confirmed) return;

  try {
    const data = await tasksAPI.update(id, { status: next });
    if (data.success) loadTasks();
    else alert(data.message);
  } catch {
    alert('Server error');
  }
}

async function deleteTask(id) {
  if (!confirm('Are you sure you want to delete this task?')) return;
  try {
    const data = await tasksAPI.delete(id);
    if (data.success) {
      document.getElementById(`task-${id}`)?.remove();
      loadTasks();
    } else {
      alert(data.message);
    }
  } catch {
    alert('Server error');
  }
}
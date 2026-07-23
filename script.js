
  // Load tasks from memory (in-session storage)
  let tasks = [];
  let currentFilter = 'all';
 
  const taskInput = document.getElementById('taskInput');
  const addBtn = document.getElementById('addBtn');
  const taskList = document.getElementById('taskList');
  const itemsLeft = document.getElementById('itemsLeft');
  const clearCompletedBtn = document.getElementById('clearCompleted');
  const filterBtns = document.querySelectorAll('.filter-btn');
 
  function addTask() {
    const text = taskInput.value.trim();
    if (text === '') return;
 
    tasks.push({
      id: Date.now(),
      text: text,
      completed: false
    });
 
    taskInput.value = '';
    renderTasks();
  }
 
  function toggleTask(id) {
    tasks = tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    );
    renderTasks();
  }
 
  function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    renderTasks();
  }
 
  function clearCompleted() {
    tasks = tasks.filter(task => !task.completed);
    renderTasks();
  }
 
  function getFilteredTasks() {
    if (currentFilter === 'active') return tasks.filter(t => !t.completed);
    if (currentFilter === 'completed') return tasks.filter(t => t.completed);
    return tasks;
  }
 
  function renderTasks() {
    const filtered = getFilteredTasks();
    taskList.innerHTML = '';
 
    if (filtered.length === 0) {
      taskList.innerHTML = '<li class="empty-msg">No tasks here 🎉</li>';
    } else {
      filtered.forEach(task => {
        const li = document.createElement('li');
        if (task.completed) li.classList.add('completed');
 
        li.innerHTML = `
          <input type="checkbox" ${task.completed ? 'checked' : ''} />
          <span>${escapeHtml(task.text)}</span>
          <button class="delete-btn">&times;</button>
        `;
 
        li.querySelector('input').addEventListener('change', () => toggleTask(task.id));
        li.querySelector('.delete-btn').addEventListener('click', () => deleteTask(task.id));
 
        taskList.appendChild(li);
      });
    }
 
    const activeCount = tasks.filter(t => !t.completed).length;
    itemsLeft.textContent = `${activeCount} item${activeCount !== 1 ? 's' : ''} left`;
  }
 
  function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }
 
  addBtn.addEventListener('click', addTask);
  taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTask();
  });
 
  clearCompletedBtn.addEventListener('click', clearCompleted);
 
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.dataset.filter;
      renderTasks();
    });
  });
 
  // Initial render
  renderTasks();